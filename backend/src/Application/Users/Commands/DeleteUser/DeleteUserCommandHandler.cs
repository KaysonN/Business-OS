using BusinessOS.Application.Abstractions;
using BusinessOS.Application.Common.Authorization;
using BusinessOS.Application.Common.Exceptions;
using MediatR;

namespace BusinessOS.Application.Users.Commands.DeleteUser;

public class DeleteUserCommandHandler : IRequestHandler<DeleteUserCommand>
{
    private readonly IUserRepository _userRepository;
    private readonly ICurrentUserService _currentUser;

    public DeleteUserCommandHandler(IUserRepository userRepository, ICurrentUserService currentUser)
    {
        _userRepository = userRepository;
        _currentUser = currentUser;
    }

    public async Task Handle(DeleteUserCommand request, CancellationToken cancellationToken)
    {
        AuthorizationGuard.EnsurePermission(_currentUser, Permissions.UsersDelete);

        var user = await _userRepository.GetByIdAsync(request.Id, cancellationToken);

        if (user is null)
        {
            throw new NotFoundException($"User with id '{request.Id}' was not found.");
        }

        await _userRepository.DeleteAsync(user, cancellationToken);
        await _userRepository.SaveChangesAsync(cancellationToken);
    }
}
