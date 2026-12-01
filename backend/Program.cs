using System.Net.Mail;
using Npgsql;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/api/health", () => Results.Ok(new { status = "ok" }));

app.MapGet("/api/db", async (IConfiguration config, CancellationToken ct) =>
{
    var connectionString = config.GetConnectionString("Main")
        ?? throw new InvalidOperationException("ConnectionStrings:Main belum diatur.");

    await using var connection = new NpgsqlConnection(connectionString);
    await connection.OpenAsync(ct);

    await using var command = new NpgsqlCommand("SELECT current_database()", connection);
    var database = await command.ExecuteScalarAsync(ct);
    return Results.Ok(new { database });
});

app.MapPost("/api/email", async (IConfiguration config) =>
{
    var host = config["Smtp:Host"]
        ?? throw new InvalidOperationException("Smtp:Host belum diatur.");
    var port = config.GetValue<int>("Smtp:Port");

    using var smtp = new SmtpClient(host, port);
    using var message = new MailMessage(
        "docker@example.test", "belajar@example.test",
        "Tes Docker Compose", "Email ini ditangkap oleh Mailpit.");

    await smtp.SendMailAsync(message);
    return Results.Ok(new { status = "email ditangkap Mailpit" });
});

app.Run();