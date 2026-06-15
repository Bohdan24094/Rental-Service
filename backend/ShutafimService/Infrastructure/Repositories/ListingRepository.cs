using Amazon.S3.Model;
using Microsoft.EntityFrameworkCore;
using ShutafimService.Application.DTO.ListingDTO;
using ShutafimService.Domain.Entities;
using ShutafimService.Domain.Enums;
using ShutafimService.Domain.Interfaces;
using ShutafimService.Infrastructure.DbContexts;
using ShutafimService.Infrastructure.Filtration.Interfaces;

namespace ShutafimService.Infrastructure.Repositories
{
    public class ListingRepository : IListingRepository
    {
        private readonly ShutafimDbContext _context;
        private readonly IFilteredListingsQueryBuilder _queryBuilder;
        public ListingRepository(ShutafimDbContext context, IFilteredListingsQueryBuilder queryBuilder)
        {
            _context = context;
            _queryBuilder = queryBuilder;
        }

        public async Task AddAsync(Listing listing, ListingStatus? status = null)
        {
            var dbSet = GetDbSetByStatus(status);
            await dbSet.AddAsync(listing);
            await _context.SaveChangesAsync();
        }

        public async Task<Listing?> GetByIdAsync(Guid id, ListingStatus? status = null)
        {
            var query = GetQueryByStatus(status);
            return await query.FirstOrDefaultAsync(l => l.Id == id);
        }

        public async Task DeleteAsync(Guid id, ListingStatus? status = null)
        {
            var query = GetQueryByStatus(status);
            var listing = await query.FirstOrDefaultAsync(l => l.Id == id);
            if (listing != null)
            {
                _context.Listings.Remove(listing);
                await _context.SaveChangesAsync();
            }
        }

        public async Task UpdateAsync(Listing listing, ListingStatus? status = null)
        {
            var query = GetQueryByStatus(status);
            var existing = await query.FirstOrDefaultAsync(l => l.Id == listing.Id);
            if (existing != null)
            {
                _context.Entry(existing).CurrentValues.SetValues(listing);
                await _context.SaveChangesAsync();
            }
        }

        public async Task<List<Listing>> GetByUserIdAsync(Guid creatorId, int limit, int offset, ListingStatus? status = null)
        {
            var query = GetQueryByStatus(status)
                .Where(l => l.ListedById == creatorId)
                .OrderByDescending(l => l.CreatedAt)
                .Skip(offset)
                .Take(limit);

            return await query.ToListAsync();
        }

        public async Task<int> CountByUserIdAsync(Guid creatorId, ListingStatus? status = null)
        {
            var query = GetQueryByStatus(status)
                .Where(l => l.ListedById == creatorId);

            return await query.CountAsync();
        }

        public async Task IncrementViewsAsync(Guid listingId, ListingStatus? status = null)
        {
            var query = GetQueryByStatus(status);
            var listing = await query.FirstOrDefaultAsync(l => l.Id == listingId);
            if (listing != null)
            {
                listing.Views = (listing.Views ?? 0) + 1;
                await _context.SaveChangesAsync();
            }
        }

        public async Task<(List<Listing>, int)> FilterAsync(ListingFilterDto filters, int limit, int offset, ListingStatus? status)
        {
            var baseQuery = GetQueryByStatus(status);
            var query = _queryBuilder.Build(baseQuery, filters);

            var totalCount = await query.CountAsync();
            var items = await query.Skip(offset).Take(limit).ToListAsync();

            return (items, totalCount);
        }


        private IQueryable<Listing> GetQueryByStatus(ListingStatus? status)
        {
            var query = _context.Listings.AsQueryable(); // default to all
            return status.HasValue ? query.Where(l => l.Status == status.Value) : query;
        }

        private DbSet<Listing> GetDbSetByStatus(ListingStatus? status)
        {
            // In future: return different DbSets for Draft, Archived, etc.
            return _context.Listings;
        }

    }
}
