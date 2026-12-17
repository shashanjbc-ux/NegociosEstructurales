using System.Text.RegularExpressions;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
builder.Services.AddRazorPages();
builder.Services.AddHttpClient("YouTube", client =>
{
    client.Timeout = TimeSpan.FromSeconds(12);
    client.DefaultRequestHeaders.UserAgent.ParseAdd("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36");
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (!app.Environment.IsDevelopment())
{
    app.UseExceptionHandler("/Error");
    // The default HSTS value is 30 days. You may want to change this for production scenarios, see https://aka.ms/aspnetcore-hsts.
    app.UseHsts();
}

app.UseHttpsRedirection();

app.UseRouting();

app.UseAuthorization();

app.MapGet("/api/youtube/resolve", async (string query, IHttpClientFactory clients) =>
{
    if (string.IsNullOrWhiteSpace(query) || query.Length > 200)
        return Results.BadRequest(new { error = "La búsqueda debe tener entre 1 y 200 caracteres." });

    var client = clients.CreateClient("YouTube");
    var searchUrl = $"https://www.youtube.com/results?search_query={Uri.EscapeDataString(query)}";
    using var response = await client.GetAsync(searchUrl);
    if (!response.IsSuccessStatusCode)
        return Results.Problem("YouTube no respondió correctamente al buscar el video.", statusCode: StatusCodes.Status502BadGateway);

    var html = await response.Content.ReadAsStringAsync();
    var ids = Regex.Matches(html, "\\\"videoId\\\":\\\"([a-zA-Z0-9_-]{11})\\\"")
        .Select(match => match.Groups[1].Value)
        .Distinct()
        .Take(8)
        .ToArray();

    return ids.Length == 0
        ? Results.NotFound(new { error = "No se encontraron videos para esa búsqueda." })
        : Results.Ok(new { ids });
});

app.MapStaticAssets();
app.MapRazorPages()
   .WithStaticAssets();

app.Run();
