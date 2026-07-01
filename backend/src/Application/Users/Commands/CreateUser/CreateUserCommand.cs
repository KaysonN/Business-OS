using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Users.Commands.CreateUser;

public record CreateUserCommand(
    string Username,
    string Email,
    string FullName,
    string Password,
    string Role = "User") : IRequest<UserDto>;
