using BusinessOS.Application.Abstractions;
using BusinessOS.Application.Common.Authorization;
using BusinessOS.Application.Common.Exceptions;
using BusinessOS.Application.Common.Mappings;
using BusinessOS.Application.Common.Models;
using MediatR;
using Microsoft.Extensions.Configuration;

namespace BusinessOS.Application.Auth.Commands.Login;

public static class LoginMessages
{
    public const string InvalidCredentials = "Incorrect email or password.";
}

public class LoginCommandHandler : IRequestHandler<LoginCommand, AuthResponse>
{
    private readonly IUserRepository _userRepository;
    private readonly IPasswordHasher _passwordHasher;
    private readonly IJwtTokenGenerator _jwtTokenGenerator;
    private readonly IConfiguration _configuration;

    public LoginCommandHandler(
        IUserRepository userRepository,
        IPasswordHasher passwordHasher,
        IJwtTokenGenerator jwtTokenGenerator,
        IConfiguration configuration)
    {
        _userRepository = userRepository;
        _passwordHasher = passwordHasher;
        _jwtTokenGenerator = jwtTokenGenerator;
        _configuration = configuration;
    }

    public async Task<AuthResponse> Handle(LoginCommand request, CancellationToken cancellationToken)
    {
        var user = await _userRepository.GetByEmailOrUsernameAsync(request.Login, cancellationToken);

        if (user is null || !_passwordHasher.Verify(request.Password, user.PasswordHash))
        {
            throw new UnauthorizedException(LoginMessages.InvalidCredentials);
        }

        if (!user.IsActive)
        {
            throw new UnauthorizedException(LoginMessages.InvalidCredentials);
        }

        var expirationMinutes = _configuration.GetValue("Jwt:ExpirationMinutes", 60);
        var token = _jwtTokenGenerator.GenerateToken(user);

        return new AuthResponse(
            token,
            DateTime.UtcNow.AddMinutes(expirationMinutes),
            UserMapper.ToDto(user),
            RolePermissionMapper.GetPermissions(user.Role));
    }
}
