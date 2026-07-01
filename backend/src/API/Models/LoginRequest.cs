using System.Text.Json.Serialization;

namespace BusinessOS.API.Models;

/// <summary>
/// Login request payload. Accepts <c>login</c> (email or username) or legacy <c>email</c>.
/// </summary>
public class LoginRequest
{
    [JsonPropertyName("login")]
    public string? Login { get; set; }

    /// <summary>Legacy field — treated as login identifier when <see cref="Login"/> is empty.</summary>
    [JsonPropertyName("email")]
    public string? Email { get; set; }

    [JsonPropertyName("password")]
    public string Password { get; set; } = string.Empty;

    public string GetLoginIdentifier()
    {
        if (!string.IsNullOrWhiteSpace(Login))
            return Login.Trim();

        if (!string.IsNullOrWhiteSpace(Email))
            return Email.Trim();

        return string.Empty;
    }
}
