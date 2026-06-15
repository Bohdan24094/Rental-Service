using AutoMapper;
using ShutafimService.Application.DTO.ListingDTO;
using ShutafimService.Application.DTO.Queries;
using ShutafimService.Application.Responses.Exceptions;
using ShutafimService.Application.Interfaces;
using ShutafimService.Application.Interfaces.Validation;
using ShutafimService.Application.Responses;
using ShutafimService.Domain.Entities;
using ShutafimService.Domain.Enums;
using ShutafimService.Domain.Interfaces;
using ShutafimService.Application.Interfaces.Photos;

namespace ShutafimService.Application.Services
{
    public class ListingService : IListingService
    {
        private readonly IListingRepository _listingRepository;
        private readonly IMapper _mapper;
        private readonly IListingValidation _listingValidation;
        private readonly IStorageService _storageService;
        private readonly IUserService _userService;
        public ListingService(IListingRepository listingRepository, IMapper mapper, IListingValidation listingValidation, IStorageService storageService, IUserService userService)
        {
            _listingRepository = listingRepository;
            _mapper = mapper;
            _listingValidation = listingValidation;
            _storageService = storageService;
            _userService = userService;
        }

        public async Task<Guid> CreateListingAsync(CreateListingDto dto, Guid creatorId)
        {
            var listing = _mapper.Map<Listing>(dto);
            listing.ListedById = creatorId;
            listing.Status = dto.Status;
            listing.CreatedAt = DateTime.UtcNow;
            listing.Views = 0;
            listing.Impressions = 0;

            await _listingRepository.AddAsync(listing, dto.Status);
            return listing.Id;
        }

        public async Task DeleteAsync(ListingQuery query)
        {
            var listing = await _listingRepository.GetByIdAsync(query.ListingId, query.CurrentStatus);
            if (listing == null)
                throw new Exception("Listing not found");

            await _listingRepository.DeleteAsync(query.ListingId, query.CurrentStatus);
        }

        public async Task UpdateStatusAsync(ListingQuery query, ListingStatus status)
        {
            var listing = await _listingRepository.GetByIdAsync(query.ListingId, query.CurrentStatus);
            if (listing == null)
                throw new Exception("Listing not found");

            if (status == ListingStatus.Active)
            {
                var validationErrors = await _listingValidation.ValidateListingBeforeActivation(listing);

                if (validationErrors.Count != 0)
                    throw new ListingValidationException(validationErrors);
            }

            listing.Status = status;
            await _listingRepository.UpdateAsync(listing);
        }

        public async Task<PagedResult<GetListingDto>> GetByUserIdPagedAsync(MyFilteredListingsQuery query, Guid creatorId)
        {
            var totalCount = await _listingRepository.CountByUserIdAsync(creatorId, query.Status);
            var listings = await _listingRepository.GetByUserIdAsync(creatorId, query.Limit, query.Offset, query.Status);
            var dtoList = _mapper.Map<List<GetListingDto>>(listings);
            await AddPhotosToListingsAsync(dtoList);

            return new PagedResult<GetListingDto>
            {
                Items = dtoList,
                TotalCount = totalCount,
                Page = (query.Offset / query.Limit) + 1,
                PageSize = query.Limit
            };
        }

        public async Task<GetListingByIdDto> GetByIdAsync(ListingQuery query)
        {
            var listing = await _listingRepository.GetByIdAsync(query.ListingId, query.CurrentStatus);
            if (listing == null)
                throw new Exception("Listing not found");

            var ListingDto = _mapper.Map<GetListingByIdDto>(listing);
            await AddPhotosToListingAsync(ListingDto);
            ListingDto.ContactInformantionUser = await _userService.GetContactInfoByIdAsync(listing.ListedById);
            return ListingDto;
        }

        public async Task<ListingStatsDto> GetStatsAsync(ListingQuery query)
        {
            var listing = await _listingRepository.GetByIdAsync(query.ListingId, query.CurrentStatus);
            if (listing == null)
                throw new Exception("Listing not found");

            return new ListingStatsDto
            {
                Views = listing.Views ?? 0,
                Impressions = listing.Impressions ?? 0
            };
        }

        public async Task UpdateListingAsync(ListingQuery query, UpdateListingDto dto)
        {
            var listing = await _listingRepository.GetByIdAsync(query.ListingId, query.CurrentStatus);
            if (listing == null)
                throw new Exception("Listing not found");

            _mapper.Map(dto, listing); 
            await _listingRepository.UpdateAsync(listing, query.CurrentStatus);
        }

        public async Task<PagedResult<GetListingDto>> GetFilteredAsync(FilteredListingsQuery query)
        {
            var (items, totalCount) = await _listingRepository.FilterAsync(query.filters, query.Limit, query.Offset, query.Status);
            var mapped = _mapper.Map<List<GetListingDto>>(items);
            await AddPhotosToListingsAsync(mapped);

            return new PagedResult<GetListingDto>
            {
                Items = mapped,
                TotalCount = totalCount,
                PageSize = query.Limit,
                Page = (query.Offset / query.Limit) + 1
            };
        }

        private async Task AddPhotosToListingsAsync(List<GetListingDto> dtos)
        {
            await Task.WhenAll(dtos.Select(async dto =>
            {
                dto.PhotosUrls = await _storageService.ListFilesAsync($"listings/{dto.ListingId}");
            }));
        }

        public async Task AddPhotosToListingAsync(GetListingDto dto)
        {
            dto.PhotosUrls = await _storageService.ListFilesAsync($"listings/{dto.ListingId}");
        }
    }
}
