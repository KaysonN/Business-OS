using BusinessOS.Application.Abstractions;
using BusinessOS.Application.Common.Authorization;
using BusinessOS.Application.Common.Exceptions;
using BusinessOS.Application.Common.Mappings;
using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Users.Commands.UpdateUser;

public class UpdateUserCommandHandler : IRequestHandler<UpdateUserCommand, UserDto>
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ICurrentUserService _currentUser;

    public UpdateUserCommandHandler(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        ICurrentUserService currentUser)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _currentUser = currentUser;
    }

    public async Task<UserDto> Handle(UpdateUserCommand request, CancellationToken cancellationToken)
    {
        AuthorizationGuard.EnsurePermission(_currentUser, Permissions.UsersUpdate);

        var user = await _userRepository.GetByIdAsync(request.Id, cancellationToken);

        if (user is null)
        {
            throw new NotFoundException($"User with id '{request.Id}' was not found.");
        }

        if (await _userRepository.UsernameExistsAsync(request.Username, request.Id, cancellationToken))
        {
            throw new ConflictException("A user with this username already exists.");
        }

        if (await _userRepository.EmailExistsAsync(request.Email, request.Id, cancellationToken))
        {
            throw new ConflictException("A user with this email already exists.");
        }

        user.Update(request.Username, request.FullName, request.Email, request.Role, request.IsActive);

        if (!string.IsNullOrWhiteSpace(request.Password))
        {
            user.UpdatePassword(_passwordHasher.Hash(request.Password));
        }

        await _userRepository.UpdateAsync(user, cancellationToken);
        await _userRepository.SaveChangesAsync(cancellationToken);

        return UserMapper.ToDto(user);
    }
}
