using BusinessOS.Application.Abstractions;
using BusinessOS.Application.Common.Authorization;
using BusinessOS.Application.Common.Exceptions;

namespace BusinessOS.Application.Common.Authorization;

public static class AuthorizationGuard
{
    public static void EnsureAuthenticated(ICurrentUserService currentUser)
    {
        if (!currentUser.IsAuthenticated || currentUser.UserId is null)
        {
            throw new UnauthorizedException("Authentication is required.");
        }
    }

    public static void EnsurePermission(ICurrentUserService currentUser, string permission)
    {
        EnsureAuthenticated(currentUser);

        if (!currentUser.HasPermission(permission))
        {
            throw new ForbiddenException();
        }
    }
}
