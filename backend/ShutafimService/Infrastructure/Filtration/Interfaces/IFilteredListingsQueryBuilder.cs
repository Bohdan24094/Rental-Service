using ShutafimService.Application.DTO.ListingDTO;
using ShutafimService.Domain.Entities;

namespace ShutafimService.Infrastructure.Filtration.Interfaces
{
    public interface IFilteredListingsQueryBuilder
    {
        IQueryable<Listing> Build(IQueryable<Listing> baseQuery, ListingFilterDto filters);
    }
}
