using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Users.Commands.UpdateProfile;

public record UpdateProfileCommand(
    string Username,
    string Email,
    string FullName,
    string? Password = null) : IRequest<UserDto>;
