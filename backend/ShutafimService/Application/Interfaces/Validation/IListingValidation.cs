using ShutafimService.Domain.Entities;
using System.ComponentModel.DataAnnotations;

namespace ShutafimService.Application.Interfaces.Validation
{
    public interface IListingValidation
    {
        Task<List<ValidationResult>> ValidateListingBeforeActivation(Listing listing);
    }
}
