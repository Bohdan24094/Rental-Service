using ShutafimService.Domain.Enums;

namespace ShutafimService.Application.DTO.Queries
{
    public class MyFilteredListingsQuery : PaginationQuery
    {
        public ListingStatus? Status { get; set; }
    }
}
