using ShutafimService.Domain.Enums;

namespace ShutafimService.Application.DTO.Queries
{
    public class ListingQuery
    {
        public Guid ListingId { get; set; }
        public ListingStatus? CurrentStatus { get; set; }
    }
}
