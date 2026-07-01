using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Users.Commands.UpdateUser;

public record UpdateUserCommand(
    Guid Id,
    string Username,
    string Email,
    string FullName,
    string Role,
    bool IsActive,
    string? Password = null) : IRequest<UserDto>;
