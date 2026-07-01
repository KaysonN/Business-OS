using BusinessOS.Application.Abstractions;
using BusinessOS.Application.Common.Authorization;
using BusinessOS.Application.Common.Exceptions;
using BusinessOS.Application.Common.Mappings;
using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Users.Commands.UpdateProfile;

public class UpdateProfileCommandHandler : IRequestHandler<UpdateProfileCommand, UserDto>
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly ICurrentUserService _currentUser;

    public UpdateProfileCommandHandler(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        ICurrentUserService currentUser)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _currentUser = currentUser;
    }

    public async Task<UserDto> Handle(UpdateProfileCommand request, CancellationToken cancellationToken)
    {
        AuthorizationGuard.EnsurePermission(_currentUser, Permissions.ProfileUpdate);

        var userId = _currentUser.UserId
            ?? throw new UnauthorizedException("Authentication is required.");

        var user = await _userRepository.GetByIdAsync(userId, cancellationToken);

        if (user is null)
        {
            throw new NotFoundException("Current user profile was not found.");
        }

        if (await _userRepository.UsernameExistsAsync(request.Username, userId, cancellationToken))
        {
            throw new ConflictException("A user with this username already exists.");
        }

        if (await _userRepository.EmailExistsAsync(request.Email, userId, cancellationToken))
        {
            throw new ConflictException("A user with this email already exists.");
        }

        user.Update(request.Username, request.FullName, request.Email, user.Role, user.IsActive);

        if (!string.IsNullOrWhiteSpace(request.Password))
        {
            user.UpdatePassword(_passwordHasher.Hash(request.Password));
        }

        await _userRepository.UpdateAsync(user, cancellationToken);
        await _userRepository.SaveChangesAsync(cancellationToken);

        return UserMapper.ToDto(user);
    }
}
