using Microsoft.AspNetCore.Mvc.Filters;
using Microsoft.Extensions.Caching.Memory;
using ShutafimService.Application.DTO.Queries;
using ShutafimService.Application.Extensions;
using ShutafimService.Domain.Interfaces;
using System;

namespace ShutafimService.Application.Filters
{
    public class IncrementViewFilter : IAsyncActionFilter
    {
        private readonly IListingRepository _listingRepository;
        private readonly IMemoryCache _cache;

        public IncrementViewFilter(IListingRepository listingRepository, IMemoryCache cache)
        {
            _listingRepository = listingRepository;
            _cache = cache;
        }

        public async Task OnActionExecutionAsync(ActionExecutingContext context, ActionExecutionDelegate next)
        {
            if (context.ActionArguments.TryGetValue("query", out var queryObj)
                && queryObj is ListingQuery query
                && query.ListingId != Guid.Empty)
            {
                var httpContext = context.HttpContext;
                var userId = httpContext.User.GetUserId();
                var ip = httpContext.Connection.RemoteIpAddress?.ToString() ?? "unknown";
                var userAgent = httpContext.Request.Headers["User-Agent"].ToString() ?? "unknown";

                string key;

                if (userId != Guid.Empty)
                {
                    key = $"viewed:{query.ListingId}:{userId}";
                }
                else
                {
                    key = $"viewed:{query.ListingId}:{ip}:{userAgent}";
                }

                if (!_cache.TryGetValue(key, out _))
                {
                    await _listingRepository.IncrementViewsAsync(query.ListingId);
                    _cache.Set(key, true, TimeSpan.FromHours(1)); // Prevent repeat view count within 1 hour
                }
            }

            await next();
        }
    }
}
