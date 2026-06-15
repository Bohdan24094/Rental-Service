using ShutafimService.Domain.Enums;

namespace ShutafimService.Application.DTO.ListingDTO
{
    public class PatchListingStatusDto
    {
        public ListingStatus DesiredStatus { get; set; }
    }
}
