using System.Globalization;
using System.Net.Http.Json;
using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;

namespace AtlasRender;

/// <summary>
/// A state is reached the way a client reaches it: an ordered list of calls to the application's own
/// interface. Values a call returns are kept by name and used in later calls and in scene addresses.
/// </summary>
internal sealed record Recipe(string Name, IReadOnlyList<RecipeStep> Steps);
internal sealed record RecipeStep(string Method, string Path, JsonElement? Body = null,
    Dictionary<string, string>? Capture = null, Dictionary<string, string>? Until = null);

internal sealed partial class RecipeRunner(HttpClient client, DateTimeOffset now, TimeSpan patience)
{
    public Dictionary<string, string> Values { get; } = new(StringComparer.Ordinal);

    public async Task RunAsync(Recipe recipe)
    {
        foreach (var step in recipe.Steps)
        {
            var path = Fill(step.Path);
            var deadline = DateTime.UtcNow + patience;
            while (true)
            {
                using var request = new HttpRequestMessage(new HttpMethod(step.Method), new Uri(path, UriKind.Relative));
                if (step.Body is { } body) request.Content = new StringContent(Fill(body.GetRawText()), Encoding.UTF8, "application/json");
                using var response = await client.SendAsync(request);
                var text = await response.Content.ReadAsStringAsync();
                if (!response.IsSuccessStatusCode)
                    throw new InvalidOperationException($"recipe '{recipe.Name}': {step.Method} {path} answered {(int)response.StatusCode}: {Short(text)}");
                using var json = text.Length > 0 && text.TrimStart()[0] is '{' or '[' ? JsonDocument.Parse(text) : null;
                if (step.Until is { } until && json is not null &&
                    until.Any(pair => !string.Equals(Read(json.RootElement, pair.Key), pair.Value, StringComparison.OrdinalIgnoreCase)))
                {
                    if (DateTime.UtcNow > deadline)
                        throw new TimeoutException($"recipe '{recipe.Name}': {step.Method} {path} never reached {string.Join(", ", until.Select(p => p.Key + "=" + p.Value))}; last answer {Short(text)}");
                    await Task.Delay(100);
                    continue;
                }
                if (step.Capture is { } capture && json is not null)
                    foreach (var (name, pointer) in capture)
                        Values[recipe.Name + "." + name] = Read(json.RootElement, pointer)
                            ?? throw new InvalidOperationException($"recipe '{recipe.Name}': {path} has no value at '{pointer}': {Short(text)}");
                break;
            }
        }
    }

    public string Fill(string text) => Placeholder().Replace(Raw().Replace(text, match => Values.TryGetValue(match.Groups[1].Value, out var raw) ? raw : throw new InvalidOperationException($"no value named '{match.Groups[1].Value}' has been captured")), match =>
    {
        var name = match.Groups[1].Value;
        if (name.StartsWith("now", StringComparison.Ordinal))
        {
            var offset = name.Length > 3 ? TimeSpan.FromHours(double.Parse(name[3..].TrimEnd('h'), CultureInfo.InvariantCulture)) : TimeSpan.Zero;
            return (now + offset).ToString("O", CultureInfo.InvariantCulture);
        }
        return Values.TryGetValue(name, out var value) ? value : throw new InvalidOperationException($"no value named '{name}' has been captured");
    });

    private static string? Read(JsonElement element, string pointer)
    {
        foreach (var part in pointer.Split('.', StringSplitOptions.RemoveEmptyEntries))
        {
            if (element.ValueKind == JsonValueKind.Array && int.TryParse(part, CultureInfo.InvariantCulture, out var index))
            {
                if (index >= element.GetArrayLength()) return null;
                element = element[index];
            }
            else if (element.ValueKind == JsonValueKind.Object && element.TryGetProperty(part, out var child)) element = child;
            else return null;
        }
        return element.ValueKind == JsonValueKind.String ? element.GetString() : element.GetRawText();
    }

    private static string Short(string text) => text.Length > 400 ? text[..400] + "…" : text;

    // "${=name}" with its quotes becomes the bare value, for numbers and nulls.
    [GeneratedRegex("\"\\$\\{=([A-Za-z0-9_.]+)\\}\"")]
    private static partial Regex Raw();

    [GeneratedRegex(@"\$\{([A-Za-z0-9_.+\-]+)\}")]
    private static partial Regex Placeholder();
}
