namespace BusinessOS.Application.Common.Authorization;

/// <summary>
/// System permissions. New modules should add permissions here and map them in <see cref="RolePermissionMapper"/>.
/// </summary>
public static class Permissions
{
    public const string DashboardView = "dashboard:view";

    public const string UsersRead = "users:read";
    public const string UsersCreate = "users:create";
    public const string UsersUpdate = "users:update";
    public const string UsersDelete = "users:delete";

    public const string ProfileRead = "profile:read";
    public const string ProfileUpdate = "profile:update";

    public static readonly IReadOnlyList<string> All =
    [
        DashboardView,
        UsersRead,
        UsersCreate,
        UsersUpdate,
        UsersDelete,
        ProfileRead,
        ProfileUpdate,
    ];
}
