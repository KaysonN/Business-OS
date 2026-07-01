namespace BusinessOS.Domain.Entities;

public class User
{
    public Guid Id { get; private set; }
    public string Username { get; private set; } = string.Empty;
    public string Email { get; private set; } = string.Empty;
    public string FullName { get; private set; } = string.Empty;
    public string PasswordHash { get; private set; } = string.Empty;
    public string Role { get; private set; } = "User";
    public bool IsActive { get; private set; } = true;
    public DateTime CreatedAt { get; private set; }
    public DateTime? UpdatedAt { get; private set; }

    private User() { }

    public static User Create(
        string username,
        string email,
        string fullName,
        string passwordHash,
        string role = "User")
    {
        return new User
        {
            Id = Guid.NewGuid(),
            Username = NormalizeUsername(username),
            Email = email.Trim().ToLowerInvariant(),
            FullName = fullName.Trim(),
            PasswordHash = passwordHash,
            Role = role,
            IsActive = true,
            CreatedAt = DateTime.UtcNow,
        };
    }

    public void Update(string username, string fullName, string email, string role, bool isActive)
    {
        Username = NormalizeUsername(username);
        FullName = fullName.Trim();
        Email = email.Trim().ToLowerInvariant();
        Role = role;
        IsActive = isActive;
        UpdatedAt = DateTime.UtcNow;
    }

    public void UpdatePassword(string passwordHash)
    {
        PasswordHash = passwordHash;
        UpdatedAt = DateTime.UtcNow;
    }

    private static string NormalizeUsername(string username) =>
        username.Trim().ToLowerInvariant();
}
