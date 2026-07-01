using BusinessOS.Application.Common.Authorization;
using BusinessOS.Application.Common.Models;
using BusinessOS.Application.Users.Commands.CreateUser;
using BusinessOS.Application.Users.Commands.DeleteUser;
using BusinessOS.Application.Users.Commands.UpdateProfile;
using BusinessOS.Application.Users.Commands.UpdateUser;
using BusinessOS.Application.Users.Queries.GetCurrentUser;
using BusinessOS.Application.Users.Queries.GetUserById;
using BusinessOS.Application.Users.Queries.GetUsers;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BusinessOS.API.Controllers;

/// <summary>
/// User management endpoints. Access is restricted by permission policies.
/// </summary>
[ApiController]
[Route("api/[controller]")]
[Authorize]
public class UsersController : ControllerBase
{
    private readonly IMediator _mediator;

    public UsersController(IMediator mediator)
    {
        _mediator = mediator;
    }

    /// <summary>
    /// Returns the authenticated user's profile.
    /// </summary>
    [HttpGet("me")]
    [Authorize(Policy = Permissions.ProfileRead)]
    [ProducesResponseType(typeof(UserDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<UserDto>> GetCurrent(CancellationToken cancellationToken)
    {
        var user = await _mediator.Send(new GetCurrentUserQuery(), cancellationToken);
        return Ok(user);
    }

    /// <summary>
    /// Updates the authenticated user's profile (cannot change role or status).
    /// </summary>
    [HttpPut("me")]
    [Authorize(Policy = Permissions.ProfileUpdate)]
    [ProducesResponseType(typeof(UserDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    public async Task<ActionResult<UserDto>> UpdateCurrent(
        [FromBody] UpdateProfileRequest request,
        CancellationToken cancellationToken)
    {
        var user = await _mediator.Send(
            new UpdateProfileCommand(request.Username, request.Email, request.FullName, request.Password),
            cancellationToken);

        return Ok(user);
    }

    /// <summary>
    /// Returns all system users. Requires admin permission.
    /// </summary>
    [HttpGet]
    [Authorize(Policy = Permissions.UsersRead)]
    [ProducesResponseType(typeof(IReadOnlyList<UserDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<IReadOnlyList<UserDto>>> GetAll(CancellationToken cancellationToken)
    {
        var users = await _mediator.Send(new GetUsersQuery(), cancellationToken);
        return Ok(users);
    }

    /// <summary>
    /// Returns a user by id. Requires admin permission.
    /// </summary>
    [HttpGet("{id:guid}")]
    [Authorize(Policy = Permissions.UsersRead)]
    [ProducesResponseType(typeof(UserDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<UserDto>> GetById(Guid id, CancellationToken cancellationToken)
    {
        var user = await _mediator.Send(new GetUserByIdQuery(id), cancellationToken);
        return Ok(user);
    }

    /// <summary>
    /// Creates a new system user. Requires admin permission.
    /// </summary>
    [HttpPost]
    [Authorize(Policy = Permissions.UsersCreate)]
    [ProducesResponseType(typeof(UserDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<UserDto>> Create(
        [FromBody] CreateUserRequest request,
        CancellationToken cancellationToken)
    {
        var user = await _mediator.Send(
            new CreateUserCommand(request.Username, request.Email, request.FullName, request.Password, request.Role),
            cancellationToken);

        return CreatedAtAction(nameof(GetById), new { id = user.Id }, user);
    }

    /// <summary>
    /// Updates an existing user. Requires admin permission.
    /// </summary>
    [HttpPut("{id:guid}")]
    [Authorize(Policy = Permissions.UsersUpdate)]
    [ProducesResponseType(typeof(UserDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status409Conflict)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<ActionResult<UserDto>> Update(
        Guid id,
        [FromBody] UpdateUserRequest request,
        CancellationToken cancellationToken)
    {
        var user = await _mediator.Send(
            new UpdateUserCommand(id, request.Username, request.Email, request.FullName, request.Role, request.IsActive, request.Password),
            cancellationToken);

        return Ok(user);
    }

    /// <summary>
    /// Deletes a user by id. Requires admin permission.
    /// </summary>
    [HttpDelete("{id:guid}")]
    [Authorize(Policy = Permissions.UsersDelete)]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status403Forbidden)]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        await _mediator.Send(new DeleteUserCommand(id), cancellationToken);
        return NoContent();
    }
}

public record CreateUserRequest(string Username, string Email, string FullName, string Password, string Role = "User");

public record UpdateUserRequest(
    string Username,
    string Email,
    string FullName,
    string Role,
    bool IsActive,
    string? Password = null);

public record UpdateProfileRequest(
    string Username,
    string Email,
    string FullName,
    string? Password = null);
