using System.ComponentModel.DataAnnotations;

namespace ShutafimService.Application.Responses.Exceptions
{
    public class ListingValidationException : Exception
    {
        public List<ValidationResult> Errors { get; }

        public ListingValidationException(List<ValidationResult> errors)
            : base("Listing validation failed.")
        {
            Errors = errors;
        }
    }
}
