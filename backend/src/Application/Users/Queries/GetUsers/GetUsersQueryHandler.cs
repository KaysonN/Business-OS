using BusinessOS.Application.Abstractions;
using BusinessOS.Application.Common.Authorization;
using BusinessOS.Application.Common.Mappings;
using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Users.Queries.GetUsers;

public class GetUsersQueryHandler : IRequestHandler<GetUsersQuery, IReadOnlyList<UserDto>>
{
    private readonly IUserRepository _userRepository;
    private readonly ICurrentUserService _currentUser;

    public GetUsersQueryHandler(IUserRepository userRepository, ICurrentUserService currentUser)
    {
        _userRepository = userRepository;
        _currentUser = currentUser;
    }

    public async Task<IReadOnlyList<UserDto>> Handle(GetUsersQuery request, CancellationToken cancellationToken)
    {
        AuthorizationGuard.EnsurePermission(_currentUser, Permissions.UsersRead);

        var users = await _userRepository.GetAllAsync(cancellationToken);
        return users.Select(UserMapper.ToDto).ToList();
    }
}
