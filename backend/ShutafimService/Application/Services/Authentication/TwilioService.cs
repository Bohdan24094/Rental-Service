using ShutafimService.Application.Interfaces.Authenticaton;

namespace ShutafimService.Application.Services.Authentication
{
    public class TwilioService : ITwilioService
    {
        public Task<string> SendSmsAsync(string phoneNumber, string message)
        {
            Console.WriteLine($"[TwilioStub] Sending SMS to {phoneNumber}: {message}");
            return Task.FromResult(message);
        }
    }

}
