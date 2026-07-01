using BusinessOS.Domain.Constants;

namespace BusinessOS.Application.Common.Authorization;

public static class RolePermissionMapper
{
    private static readonly IReadOnlyDictionary<string, IReadOnlySet<string>> RolePermissions =
        new Dictionary<string, IReadOnlySet<string>>(StringComparer.OrdinalIgnoreCase)
        {
            [UserRoles.Admin] = new HashSet<string>(Permissions.All, StringComparer.OrdinalIgnoreCase),
            [UserRoles.User] = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
            {
                Permissions.DashboardView,
                Permissions.ProfileRead,
                Permissions.ProfileUpdate,
            },
        };

    public static IReadOnlyList<string> GetPermissions(string role)
    {
        if (RolePermissions.TryGetValue(role, out var permissions))
        {
            return permissions.OrderBy(p => p).ToList();
        }

        return [];
    }

    public static bool HasPermission(string role, string permission) =>
        RolePermissions.TryGetValue(role, out var permissions) &&
        permissions.Contains(permission);
}
