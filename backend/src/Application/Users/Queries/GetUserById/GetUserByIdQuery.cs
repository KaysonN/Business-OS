using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Users.Queries.GetUserById;

public record GetUserByIdQuery(Guid Id) : IRequest<UserDto>;
