namespace BusinessOS.Application.Common.Models;

public record AuthResponse(
    string AccessToken,
    DateTime ExpiresAt,
    UserDto User,
    IReadOnlyList<string> Permissions);
