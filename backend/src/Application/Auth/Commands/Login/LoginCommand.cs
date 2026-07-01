using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Auth.Commands.Login;

public record LoginCommand(string Login, string Password) : IRequest<AuthResponse>;
