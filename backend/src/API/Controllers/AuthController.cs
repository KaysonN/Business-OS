using BusinessOS.Application.Auth.Commands.Login;
using BusinessOS.Application.Common.Models;
using BusinessOS.API.Models;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace BusinessOS.API.Controllers;

/// <summary>
/// Authentication endpoints for the BusinessOS platform.
/// </summary>
[ApiController]
[Route("api/[controller]")]
[AllowAnonymous]
public class AuthController : ControllerBase
{
    private readonly IMediator _mediator;

    public AuthController(IMediator mediator)
    {
        _mediator = mediator;
    }

    /// <summary>
    /// Authenticates a user and returns a JWT access token.
    /// </summary>
    /// <remarks>
    /// Default seeded credentials for development:
    /// - Username: admin
    /// - Email: admin@businessos.com
    /// - Password: admin
    /// </remarks>
    /// <param name="request">Login credentials.</param>
    /// <param name="cancellationToken">Cancellation token.</param>
    /// <returns>JWT access token and user profile.</returns>
    /// <response code="200">Authentication successful.</response>
    /// <response code="401">Incorrect email or password.</response>
    /// <response code="400">Validation error.</response>
    [HttpPost("login")]
    [ProducesResponseType(typeof(AuthResponse), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status401Unauthorized)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<AuthResponse>> Login(
        [FromBody] LoginRequest request,
        CancellationToken cancellationToken)
    {
        var loginIdentifier = request.GetLoginIdentifier();

        if (string.IsNullOrWhiteSpace(loginIdentifier))
        {
            return BadRequest(new { detail = "Email or username is required." });
        }

        var result = await _mediator.Send(
            new LoginCommand(loginIdentifier, request.Password),
            cancellationToken);

        return Ok(result);
    }
}
