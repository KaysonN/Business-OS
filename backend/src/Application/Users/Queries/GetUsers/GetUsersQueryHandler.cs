using BusinessOS.Application.Abstractions;
using BusinessOS.Application.Common.Mappings;
using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Users.Queries.GetUsers;

public class GetUsersQueryHandler : IRequestHandler<GetUsersQuery, IReadOnlyList<UserDto>>
{
    private readonly IUserRepository _userRepository;

    public GetUsersQueryHandler(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<IReadOnlyList<UserDto>> Handle(GetUsersQuery request, CancellationToken cancellationToken)
    {
        var users = await _userRepository.GetAllAsync(cancellationToken);
        return users.Select(UserMapper.ToDto).ToList();
    }
}
