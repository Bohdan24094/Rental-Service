using ShutafimService.Application.DTO.ListingDTO;
using ShutafimService.Domain.Enums;

namespace ShutafimService.Application.DTO.Queries
{
    public class FilteredListingsQuery : PaginationQuery
    {
        public ListingFilterDto? filters {  get; set; }
        public ListingStatus? Status {  get; set; }
    }
}
