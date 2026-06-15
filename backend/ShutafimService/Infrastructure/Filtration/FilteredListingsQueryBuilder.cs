using ShutafimService.Application.DTO.ListingDTO;
using ShutafimService.Infrastructure.Filtration.Interfaces;
using ShutafimService.Domain.Entities;

namespace ShutafimService.Infrastructure.Filtration
{
    public class FilteredListingsQueryBuilder : IFilteredListingsQueryBuilder
    {
        public IQueryable<Listing> Build(IQueryable<Listing> query, ListingFilterDto? filters = null)
        {
            if (filters == null)
                return query;

            if (filters.RentalType is { Count: > 0 })
                query = query.Where(l => l.RentalType.HasValue &&
                                         filters.RentalType!.Contains(l.RentalType.Value));

            if (filters.PropertyType is { Count: > 0 })
                query = query.Where(l => l.PropertyType.HasValue &&
                                         filters.PropertyType!.Contains(l.PropertyType.Value));

            if (filters.Shelter is { Count: > 0})
                query = query.Where(l => l.Shelter.HasValue && filters.Shelter!.Contains(l.Shelter.Value));

            if (filters.Furnished.HasValue)
                query = query.Where(l => l.Furnished == filters.Furnished);

            if (filters.Guarantor.HasValue)
                query = query.Where(l => l.Guarantor == filters.Guarantor);

            // Ranges
            query = ApplyRangeFilters(query, filters);

            // Dates
            if (filters.CheckInDate.HasValue)
                query = query.Where(l => l.CheckInDate >= filters.CheckInDate);

            if (filters.CheckOutDate.HasValue)
                query = query.Where(l => l.CheckOutDate <= filters.CheckOutDate);

            // Location (optional)
           //if (filters.Latitude.HasValue && filters.Longitude.HasValue && filters.RadiusKm.HasValue)
           //{
           //    var lat = filters.Latitude.Value;
           //    var lng = filters.Longitude.Value;
           //    var radius = filters.RadiusKm.Value;
           //
           //    // Consider doing geospatial filtering via raw SQL or a custom DB function
           //    // Keep it optional or documented here
           //}

            if (filters.Amenities?.Count > 0)
                query = query.Where(l => l.Amenities != null && filters.Amenities.All(a => l.Amenities.Contains(a)));

            if (filters.UtilitiesCovered?.Count > 0)
                query = query.Where(l => l.UtilitiesCovered != null && filters.UtilitiesCovered.All(u => l.UtilitiesCovered.Contains(u)));

            return query;
        }

        private IQueryable<Listing> ApplyRangeFilters(IQueryable<Listing> query, ListingFilterDto filters)
        {
            if (filters.AreaMin.HasValue)
                query = query.Where(l => l.AreaM2 >= filters.AreaMin);

            if (filters.AreaMax.HasValue)
                query = query.Where(l => l.AreaM2 <= filters.AreaMax);

            if (filters.PriceMin.HasValue)
                query = query.Where(l => l.Price >= filters.PriceMin);

            if (filters.PriceMax.HasValue)
                query = query.Where(l => l.Price <= filters.PriceMax);

            if (filters.NumberOfRoomsMin.HasValue)
                query = query.Where(l => l.NumberOfRooms >= filters.NumberOfRoomsMin);

            if (filters.NumberOfRoomsMax.HasValue)
                query = query.Where(l => l.NumberOfRooms <= filters.NumberOfRoomsMax);

            if (filters.Floor.HasValue)
                query = query.Where(l => l.Floor == filters.Floor);

            return query;
        }
    }
}
