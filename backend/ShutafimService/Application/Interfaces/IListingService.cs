using ShutafimService.Application.DTO.ListingDTO;
using ShutafimService.Application.DTO.Queries;
using ShutafimService.Application.Responses;
using ShutafimService.Domain.Enums;

namespace ShutafimService.Application.Interfaces
{
    public interface IListingService
    {
        Task<Guid> CreateListingAsync(CreateListingDto dto, Guid creatorId);
        Task DeleteAsync(ListingQuery query);
        Task UpdateStatusAsync(ListingQuery query, ListingStatus status);
        Task<PagedResult<GetListingDto>> GetByUserIdPagedAsync(MyFilteredListingsQuery query, Guid creatorId);
        Task<GetListingByIdDto> GetByIdAsync(ListingQuery query);
        Task<ListingStatsDto> GetStatsAsync(ListingQuery query);
        Task UpdateListingAsync(ListingQuery query, UpdateListingDto dto);
        Task<PagedResult<GetListingDto>> GetFilteredAsync(FilteredListingsQuery query);
    }
}
