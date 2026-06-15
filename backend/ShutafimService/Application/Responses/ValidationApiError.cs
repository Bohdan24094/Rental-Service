namespace ShutafimService.Application.Responses
{
    public class ValidationApiError : ApiError
    {
        public object? Details { get; set; }
    }
}
