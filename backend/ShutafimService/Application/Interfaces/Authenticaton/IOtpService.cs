using ShutafimService.Application.DTO;

namespace ShutafimService.Application.Interfaces.Authenticaton
{
    public interface IOtpService
    {
        Task SendOtpAsync(string phoneNumber, string purpose, string? username = null, string? firstName = null);
        Task<OtpEntry?> VerifyOtpAsync(string phoneNumber, string code);
        Task<OtpEntry?> SendAndVerifyOtpForDebug(string phoneNumber, string purpose, string? username = null, string? firstName = null);

    }
}
