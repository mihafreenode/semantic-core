using System.Reflection;
using System.Runtime.CompilerServices;
using System.Security.Cryptography;
using System.Text;
using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.Json.Serialization.Metadata;

namespace AtlasRender;

internal sealed class UnhandledFixtureRequestException(string message) : InvalidOperationException(message);

/// <summary>
/// Stands where a service of the application stands, for any interface. A scene whose state is "seed" goes
/// through to the real service; "record:set" does the same and writes each answer down; "replay:set" answers
/// only from what was written, and anything unanswered is a failure that names the call. One file per call,
/// named by the method and a hash of its arguments, so a fixture can be read, edited and reviewed.
/// </summary>
internal class SceneSeam<TService> : DispatchProxy where TService : class
{
    private TService _inner = null!;
    private Func<SceneContext?> _context = null!;
    private SceneCatalog _catalog = null!;
    private Diagnostics _diagnostics = null!;

    public static TService Wrap(TService inner, Func<SceneContext?> context, SceneCatalog catalog, Diagnostics diagnostics)
    {
        var proxy = Create<TService, SceneSeam<TService>>();
        var seam = (SceneSeam<TService>)(object)proxy;
        (seam._inner, seam._context, seam._catalog, seam._diagnostics) = (inner, context, catalog, diagnostics);
        return proxy;
    }

    protected override object? Invoke(MethodInfo? method, object?[]? args)
    {
        ArgumentNullException.ThrowIfNull(method);
        var scene = _context()?.Scene;
        var parts = (scene?.State ?? "seed").Split(':', 2);
        var (mode, set) = parts.Length == 2 ? (_catalog.Replay ? "replay" : parts[0], parts[1]) : ("seed", "");
        var payload = Awaited(method.ReturnType);
        var name = typeof(TService).Name + "." + method.Name;
        // Two states no data can produce: a call that fails, and one that has not answered yet. The page's own
        // handling of each is what gets drawn. A call is held only once the page is live, so the first answer
        // still arrives and a browser has a page to show the waiting in.
        if (scene?.Fail?.Contains(name) == true) throw new InvalidOperationException($"atlas scene {scene.Scene}: {name} fails in this scene");
        if (scene?.Hold?.Contains(name) == true && _context()?.FirstAnswer == false && payload != typeof(void) && method.ReturnType != payload)
            return Wrapped(method.ReturnType, payload, null, never: true);
        if (mode == "seed" || payload == typeof(void)) return Call(method, args);

        var data = (args ?? []).Where(a => a is not CancellationToken).ToArray();
        var file = Path.Combine(_catalog.FixtureRoot, set, $"{name}-{Key(data)}.json");
        if (mode == "replay") return Wrapped(method.ReturnType, payload, Read(file, name, set, payload, scene));
        var result = Call(method, args);
        return method.ReturnType == payload ? Written(file, name, data, result, scene) : Continue(method.ReturnType, payload, result!, value => Written(file, name, data, value, scene));
    }

    private object? Call(MethodInfo method, object?[]? args)
    {
        try { return method.Invoke(_inner, args); }
        catch (TargetInvocationException exception) when (exception.InnerException is not null)
        {
            System.Runtime.ExceptionServices.ExceptionDispatchInfo.Capture(exception.InnerException).Throw();
            throw;
        }
    }

    private object? Written(string file, string name, object?[] data, object? result, SceneRequest? scene)
    {
        try
        {
            Directory.CreateDirectory(Path.GetDirectoryName(file)!);
            var envelope = new Dictionary<string, object?>
            {
                ["call"] = name,
                ["arguments"] = JsonSerializer.SerializeToElement(data, FixtureJson.Options),
                ["result"] = result is null ? null : JsonSerializer.SerializeToElement(result, result.GetType(), FixtureJson.Options),
                ["origin"] = "recorded from the application's own service",
            };
            File.WriteAllText(file + ".tmp", JsonSerializer.Serialize(envelope, FixtureJson.Options));
            File.Move(file + ".tmp", file, overwrite: true);
        }
        catch (Exception exception) when (exception is NotSupportedException or JsonException or InvalidOperationException)
        {
            _diagnostics.Add(scene?.Scene, $"could not record {name}: {exception.Message}");
        }
        return result;
    }

    private object? Read(string file, string name, string set, Type payload, SceneRequest? scene)
    {
        if (!File.Exists(file)) throw Unhandled($"unhandled fixture request {name} ({Path.GetFileName(file)}) in fixture set '{set}'", scene);
        try
        {
            using var document = JsonDocument.Parse(File.ReadAllText(file));
            var recorded = document.RootElement.GetProperty("result");
            var answer = recorded.Deserialize(payload, FixtureJson.Options);
            foreach (var drift in FixtureJson.Drift(recorded, answer, payload).Take(5))
                _diagnostics.Add(scene?.Scene, $"fixture {Path.GetFileName(file)} is older than the application: {drift}");
            return answer;
        }
        catch (Exception exception) when (exception is NotSupportedException or JsonException or InvalidOperationException or KeyNotFoundException)
        {
            throw Unhandled($"fixture {Path.GetFileName(file)} could not be read back as {payload.Name}: {exception.Message}", scene);
        }
    }

    private UnhandledFixtureRequestException Unhandled(string line, SceneRequest? scene)
    {
        _diagnostics.Add(scene?.Scene, line);
        return new UnhandledFixtureRequestException(line);
    }

    private static string Key(object?[] data) =>
        Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(JsonSerializer.Serialize(data, FixtureJson.Options))))[..8].ToLowerInvariant();

    private static Type Awaited(Type type) =>
        type == typeof(Task) || type == typeof(ValueTask) ? typeof(void)
        : type.IsGenericType && (type.GetGenericTypeDefinition() == typeof(Task<>) || type.GetGenericTypeDefinition() == typeof(ValueTask<>)) ? type.GetGenericArguments()[0]
        : type;

    private static object? Wrapped(Type returnType, Type payload, object? value, bool never = false)
    {
        if (returnType == payload) return value;
        var task = never
            ? typeof(TaskCompletionSource<>).MakeGenericType(payload).GetProperty("Task")!.GetValue(Activator.CreateInstance(typeof(TaskCompletionSource<>).MakeGenericType(payload)))!
            : typeof(Task).GetMethod(nameof(Task.FromResult))!.MakeGenericMethod(payload).Invoke(null, [value])!;
        return returnType.GetGenericTypeDefinition() == typeof(Task<>) ? task : Activator.CreateInstance(returnType, task);
    }

    private static object Continue(Type returnType, Type payload, object pending, Func<object?, object?> then) =>
        typeof(SceneSeam<TService>).GetMethod(nameof(ContinueTyped), BindingFlags.NonPublic | BindingFlags.Static)!
            .MakeGenericMethod(payload).Invoke(null, [returnType, pending, then])!;

    private static object ContinueTyped<T>(Type returnType, object pending, Func<object?, object?> then)
    {
        var isValueTask = returnType.GetGenericTypeDefinition() == typeof(ValueTask<>);
        async Task<T> Run()
        {
            var value = isValueTask ? await (ValueTask<T>)pending : await (Task<T>)pending;
            then(value);
            return value;
        }
        return isValueTask ? new ValueTask<T>(Run()) : Run();
    }
}

internal static class FixtureJson
{
    public static readonly JsonSerializerOptions Options = new(JsonSerializerDefaults.General)
    {
        WriteIndented = true,
        ReferenceHandler = ReferenceHandler.IgnoreCycles,
        Converters = { new JsonStringEnumConverter() },
        TypeInfoResolver = new DefaultJsonTypeInfoResolver { Modifiers = { Hydrate } },
    };


    /// <summary>
    /// A fixture recorded before an answer type changed still reads back, with defaults where the type grew and
    /// silence where it shrank, and the page would be drawn from an answer the application can no longer give.
    /// Reading the answer back and writing it again shows both: names only one side has.
    /// </summary>
    public static IReadOnlyList<string> Drift(JsonElement recorded, object? readBack, Type type)
    {
        var now = readBack is null ? default : JsonSerializer.SerializeToElement(readBack, type, Options);
        HashSet<string> before = [], after = [];
        Names(recorded, "", before);
        if (readBack is not null) Names(now, "", after);
        return [.. after.Except(before).Order(StringComparer.Ordinal).Select(n => "the answer type now has " + n),
                .. before.Except(after).Order(StringComparer.Ordinal).Select(n => "the answer type no longer has " + n)];
    }

    private static void Names(JsonElement element, string path, HashSet<string> names)
    {
        if (element.ValueKind == JsonValueKind.Object)
            foreach (var property in element.EnumerateObject()) { names.Add(path + "/" + property.Name); Names(property.Value, path + "/" + property.Name, names); }
        else if (element.ValueKind == JsonValueKind.Array)
        {
            // by position: one element that lacks a name must not be hidden by a neighbour that has it
            var index = 0;
            foreach (var item in element.EnumerateArray()) Names(item, path + "[" + index++ + "]", names);
        }
    }

    // An answer type may be built only by its own factory methods (a private constructor, read-only
    // properties). To read one back from a file, make the object without running a constructor and write each
    // property through its compiler-made backing field. No type of the application is named here.
    private static void Hydrate(JsonTypeInfo info)
    {
        if (info.Kind != JsonTypeInfoKind.Object) return;
        var type = info.Type;
        if (info.CreateObject is null && !type.IsAbstract && !type.IsInterface &&
            type.GetConstructors(BindingFlags.Public | BindingFlags.Instance).Length != 1)
            info.CreateObject = () => RuntimeHelpers.GetUninitializedObject(type);
        foreach (var property in info.Properties)
        {
            if (property.Set is not null) continue;
            var field = type.GetField($"<{property.Name}>k__BackingField", BindingFlags.NonPublic | BindingFlags.Instance);
            if (field is not null) property.Set = (target, value) => field.SetValue(target, value);
        }
    }
}
