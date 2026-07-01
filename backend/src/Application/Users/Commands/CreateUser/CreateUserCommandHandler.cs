using BusinessOS.Application.Abstractions;
using BusinessOS.Application.Common.Authorization;
using BusinessOS.Application.Common.Exceptions;
using BusinessOS.Application.Common.Mappings;
using BusinessOS.Application.Common.Models;
using BusinessOS.Domain.Entities;
using MediatR;

namespace BusinessOS.Application.Users.Commands.CreateUser;

public class CreateUserCommandHandler : IRequestHandler<CreateUserCommand, UserDto>
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ICurrentUserService _currentUser;

    public CreateUserCommandHandler(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        ICurrentUserService currentUser)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _currentUser = currentUser;
    }

    public async Task<UserDto> Handle(CreateUserCommand request, CancellationToken cancellationToken)
    {
        AuthorizationGuard.EnsurePermission(_currentUser, Permissions.UsersCreate);

        if (await _userRepository.UsernameExistsAsync(request.Username, cancellationToken: cancellationToken))
        {
            throw new ConflictException("A user with this username already exists.");
        }

        if (await _userRepository.EmailExistsAsync(request.Email, cancellationToken: cancellationToken))
        {
            throw new ConflictException("A user with this email already exists.");
        }

        var user = User.Create(
            request.Username,
            request.Email,
            request.FullName,
            _passwordHasher.Hash(request.Password),
            request.Role);

        await _userRepository.AddAsync(user, cancellationToken);
        await _userRepository.SaveChangesAsync(cancellationToken);

        return UserMapper.ToDto(user);
    }
}
