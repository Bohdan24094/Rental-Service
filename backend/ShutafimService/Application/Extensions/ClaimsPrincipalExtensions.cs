using System.Security.Claims;

namespace ShutafimService.Application.Extensions
{
    public static class ClaimsPrincipalExtensions
    {
        public static Guid GetUserId(this ClaimsPrincipal user)
        {
            var userIdClaim = user?.FindFirst("uid");
            if (userIdClaim == null)
                return Guid.Empty;

            return Guid.TryParse(userIdClaim.Value, out var guid) ? guid : Guid.Empty;
        }
    }
}
