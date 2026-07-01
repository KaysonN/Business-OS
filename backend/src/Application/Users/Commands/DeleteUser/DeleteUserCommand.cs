using MediatR;

namespace BusinessOS.Application.Users.Commands.DeleteUser;

public record DeleteUserCommand(Guid Id) : IRequest;
