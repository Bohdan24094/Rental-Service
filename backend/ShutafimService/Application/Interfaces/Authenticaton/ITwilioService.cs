namespace ShutafimService.Application.Interfaces.Authenticaton
{
    public interface ITwilioService
    {
        Task<string> SendSmsAsync(string phoneNumber, string message);
    }

}
