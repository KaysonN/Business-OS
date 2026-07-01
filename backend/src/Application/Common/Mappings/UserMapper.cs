using BusinessOS.Application.Common.Models;
using BusinessOS.Domain.Entities;

namespace BusinessOS.Application.Common.Mappings;

public static class UserMapper
{
    public static UserDto ToDto(User user) =>
        new(
            user.Id,
            user.Username,
            user.Email,
            user.FullName,
            user.Role,
            user.IsActive,
            user.CreatedAt,
            user.UpdatedAt);
}
