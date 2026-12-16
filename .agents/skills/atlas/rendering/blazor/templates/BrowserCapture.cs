using Microsoft.Playwright;

namespace AtlasRender;

/// <summary>
/// Opens a scene in a real browser against the same host, lets the page become interactive, does the
/// scene's steps, and hands back the page as it then stands. One browser process; a fresh context per scene.
/// </summary>
internal sealed class BrowserCapture(IPlaywright playwright, IBrowser browser, Uri origin, string? ready) : IAsyncDisposable
{
    public static async Task<BrowserCapture> StartAsync(Uri origin, string? ready)
    {
        var playwright = await Playwright.CreateAsync();
        return new BrowserCapture(playwright, await playwright.Chromium.LaunchAsync(new() { Headless = true }), origin, ready);
    }

    public async Task<(int Status, string Html, string? Screenshot)> CaptureAsync(SceneRequest scene, string address, string screenshotPath, List<string> problems)
    {
        await using var context = await browser.NewContextAsync(new()
        {
            ViewportSize = new() { Width = scene.Width ?? 1440, Height = scene.Height ?? 900 },
            Locale = scene.Locale, TimezoneId = scene.TimeZone,
        });
        var page = await context.NewPageAsync();
        page.Console += (_, message) => { if (message.Type == "error") problems.Add("browser console: " + message.Text); };
        page.PageError += (_, error) => problems.Add("page error: " + error);
        page.RequestFailed += (_, request) => { if (!request.Url.Contains("/_blazor", StringComparison.Ordinal)) /* the framework's own connection closes with the page */ problems.Add("request failed: " + request.Url); };
        page.Request += (_, request) =>
        {
            if (Uri.TryCreate(request.Url, UriKind.Absolute, out var uri) && uri.Scheme is "http" or "https" && uri.Authority != origin.Authority)
                problems.Add("the page asked another origin: " + request.Url);
        };
        var response = await page.GotoAsync(new Uri(origin, address).ToString(), new() { WaitUntil = WaitUntilState.NetworkIdle });
        // Ready when the provider says so: for a server-interactive page, the framework's script is up and the
        // connection is not being re-made. A page with no script has nothing to wait for.
        if (ready is not null) await page.WaitForFunctionAsync(ready, null, new() { Timeout = 15_000 });
        foreach (var step in scene.Steps ?? [])
        {
            if (step.Click is { } click) await page.Locator(click).First.ClickAsync(new() { Timeout = 10_000 });
            if (step.Fill is { } fill) await page.Locator(fill).First.FillAsync(step.Text ?? "", new() { Timeout = 10_000 });
            // Present, not necessarily visible: an application may mark "settled" with an element nobody sees.
            if (step.WaitFor is { } wait) await page.Locator(wait).First.WaitForAsync(new() { Timeout = 10_000, State = WaitForSelectorState.Attached });
        }
        await page.WaitForLoadStateAsync(LoadState.NetworkIdle);
        // The framework shows this bar when a component failed after the page went live; the page text alone would not say so.
        if (await page.Locator("#blazor-error-ui").IsVisibleAsync()) problems.Add("the page shows the framework's unhandled-error bar");
        await page.ScreenshotAsync(new() { Path = screenshotPath, FullPage = true });
        return (response?.Status ?? 0, await page.ContentAsync(), screenshotPath);
    }

    public async ValueTask DisposeAsync()
    {
        await browser.DisposeAsync();
        playwright.Dispose();
    }
}
