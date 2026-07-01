using BusinessOS.Application.Common.Models;
using MediatR;

namespace BusinessOS.Application.Users.Queries.GetCurrentUser;

public record GetCurrentUserQuery : IRequest<UserDto>;
