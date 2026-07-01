using BusinessOS.Domain.Entities;

namespace BusinessOS.Application.Abstractions;

public interface IJwtTokenGenerator
{
    string GenerateToken(User user);
}
