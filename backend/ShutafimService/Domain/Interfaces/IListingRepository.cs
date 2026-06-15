using ShutafimService.Application.DTO.ListingDTO;
using ShutafimService.Domain.Entities;
using ShutafimService.Domain.Enums;

namespace ShutafimService.Domain.Interfaces
{
    public interface IListingRepository
    {
        Task AddAsync(Listing listing, ListingStatus? status = null);
        Task<Listing?> GetByIdAsync(Guid id, ListingStatus? status = null);
        Task DeleteAsync(Guid listingId, ListingStatus? status = null);
        Task UpdateAsync(Listing listing, ListingStatus? status = null);
        Task<List<Listing>> GetByUserIdAsync(Guid creatorId, int limit, int offset, ListingStatus? status = null);
        Task<int> CountByUserIdAsync(Guid creatorId, ListingStatus? status = null);
        Task IncrementViewsAsync(Guid listingId, ListingStatus? status = null);
        Task<(List<Listing>, int)> FilterAsync(ListingFilterDto filters, int limit, int offset, ListingStatus? status = null);
    }
}
