using LendingDesk.Components;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddRazorComponents()
    .AddInteractiveServerComponents();

builder.Services.AddSingleton(TimeProvider.System);
builder.Services.AddSingleton<LendingDesk.ILoanDesk, LendingDesk.LoanDesk>();
builder.Services.AddHttpClient("notices", c => c.BaseAddress = new Uri("https://notices.invalid/"));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error", createScopeForErrors: true);
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}
app.UseStatusCodePagesWithReExecute("/not-found", createScopeForStatusCodePages: true);

app.UseAntiforgery();

app.MapStaticAssets();
app.MapRazorComponents<App>()
    .AddInteractiveServerRenderMode();

app.MapPost("/api/loans", async (LendingDesk.LendRequest r, LendingDesk.ILoanDesk desk) => Results.Ok(await desk.LendAsync(r.Title, r.Member)));
app.MapGet("/notice", async (IHttpClientFactory http) => (await http.CreateClient("notices").GetStringAsync("due")));

app.Run();

namespace LendingDesk { public sealed record LendRequest(string Title, string Member); }
public partial class Program;
