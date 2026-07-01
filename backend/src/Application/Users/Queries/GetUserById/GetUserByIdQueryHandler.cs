using BusinessOS.Application.Abstractions;
using BusinessOS.Application.Common.Exceptions;
using BusinessOS.Application.Common.Mappings;
using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Users.Queries.GetUserById;

public class GetUserByIdQueryHandler : IRequestHandler<GetUserByIdQuery, UserDto>
{
    private readonly IUserRepository _userRepository;

    public GetUserByIdQueryHandler(IUserRepository userRepository)
    {
        _userRepository = userRepository;
    }

    public async Task<UserDto> Handle(GetUserByIdQuery request, CancellationToken cancellationToken)
    {
        var user = await _userRepository.GetByIdAsync(request.Id, cancellationToken);

        if (user is null)
        {
            throw new NotFoundException($"User with id '{request.Id}' was not found.");
        }

        return UserMapper.ToDto(user);
    }
}
