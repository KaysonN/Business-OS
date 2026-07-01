using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using BusinessOS.Application.Abstractions;
using BusinessOS.Application.Common.Authorization;
using Microsoft.AspNetCore.Http;

namespace BusinessOS.Infrastructure.Identity;

public class CurrentUserService : ICurrentUserService
{
    private readonly IHttpContextAccessor _httpContextAccessor;

    public CurrentUserService(IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }

    private ClaimsPrincipal? User => _httpContextAccessor.HttpContext?.User;

    public bool IsAuthenticated => User?.Identity?.IsAuthenticated ?? false;

    public Guid? UserId
    {
        get
        {
            var userIdClaim = User?.FindFirstValue(ClaimTypes.NameIdentifier)
                ?? User?.FindFirstValue(JwtRegisteredClaimNames.Sub);

            return Guid.TryParse(userIdClaim, out var id) ? id : null;
        }
    }

    public string? Role => User?.FindFirstValue(ClaimTypes.Role);

    public IReadOnlyList<string> Permissions =>
        User?.FindAll("permission").Select(c => c.Value).Distinct(StringComparer.OrdinalIgnoreCase).ToList() ?? [];

    public bool IsInRole(string role) =>
        string.Equals(Role, role, StringComparison.OrdinalIgnoreCase);

    public bool HasPermission(string permission)
    {
        if (Permissions.Contains(permission, StringComparer.OrdinalIgnoreCase))
        {
            return true;
        }

        return Role is not null && RolePermissionMapper.HasPermission(Role, permission);
    }
}
