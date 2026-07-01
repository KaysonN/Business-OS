using BusinessOS.Application.Abstractions;
using BusinessOS.Domain.Entities;
using BusinessOS.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace BusinessOS.Infrastructure.Persistence.Seed;

public static class DatabaseSeeder
{
    public static async Task SeedAsync(IServiceProvider serviceProvider)
    {
        using var scope = serviceProvider.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
        var passwordHasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher>();
        var logger = scope.ServiceProvider.GetRequiredService<ILogger<ApplicationDbContext>>();

        await context.Database.MigrateAsync();

        await BackfillMissingUsernamesAsync(context, logger);

        if (await context.Users.AnyAsync(u => u.Email == "admin@businessos.com"))
        {
            return;
        }

        var admin = User.Create(
            "admin",
            "admin@businessos.com",
            "Admin",
            passwordHasher.Hash("admin"),
            "Admin");

        context.Users.Add(admin);
        await context.SaveChangesAsync();

        logger.LogInformation("Default admin user seeded (username: admin, email: admin@businessos.com).");
    }

    private static async Task BackfillMissingUsernamesAsync(
        ApplicationDbContext context,
        ILogger logger)
    {
        var usersWithoutUsername = await context.Users
            .Where(u => u.Username == string.Empty)
            .ToListAsync();

        var changed = false;

        foreach (var user in usersWithoutUsername)
        {
            var username = user.Email.Split('@')[0];
            user.Update(username, user.FullName, user.Email, user.Role, user.IsActive);
            logger.LogInformation("Backfilled username '{Username}' for user {Email}.", username, user.Email);
            changed = true;
        }

        var admin = await context.Users.FirstOrDefaultAsync(u => u.Email == "admin@businessos.com");
        if (admin is not null && admin.Username != "admin")
        {
            admin.Update("admin", admin.FullName, admin.Email, admin.Role, admin.IsActive);
            logger.LogInformation("Admin username set to 'admin'.");
            changed = true;
        }

        if (changed)
        {
            await context.SaveChangesAsync();
        }
    }
}
