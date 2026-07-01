using BusinessOS.Application.Common.Authorization;
using Microsoft.AspNetCore.Authorization;

namespace BusinessOS.API.Authorization;

public static class AuthorizationPolicies
{
    public static void Register(AuthorizationOptions options)
    {
        foreach (var permission in Permissions.All)
        {
            options.AddPolicy(permission, policy =>
                policy.RequireClaim("permission", permission));
        }
    }
}
