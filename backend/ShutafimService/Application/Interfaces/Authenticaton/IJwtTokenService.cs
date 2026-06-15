namespace ShutafimService.Application.Interfaces.Authenticaton
{
    public interface IJwtTokenService
    {
        string GenerateToken(Guid userId, string phoneNumber);

    }
}
