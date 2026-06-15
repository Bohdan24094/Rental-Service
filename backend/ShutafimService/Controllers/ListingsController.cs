using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ShutafimService.Application.DTO.ListingDTO;
using ShutafimService.Application.DTO.Queries;
using ShutafimService.Application.Extensions;
using ShutafimService.Application.Filters;
using ShutafimService.Application.Interfaces;
using ShutafimService.Application.Interfaces.Photos;
using ShutafimService.Application.Responses;
using ShutafimService.Application.Responses.Exceptions;

namespace ShutafimService.Controllers
{
    [ApiController]
    [Route("listings")]
    [Authorize]
    public class ListingsController : ControllerBase
    {
        private readonly IStorageService _storageService;
        private readonly IListingService _listingService;

        public ListingsController(IStorageService storageService, IListingService listingService)
        {
            _storageService = storageService;
            _listingService = listingService;
        }

        //POST /listings
        [HttpPost]
        [AllowAnonymous]
        public async Task<IActionResult> CreateListing([FromBody] CreateListingDto dto)
        {
            try
            {
                var creatorId = User.GetUserId();
                var id = await _listingService.CreateListingAsync(dto, creatorId);
                return Ok(ApiResponse<object>.SuccessResponse(new { listingId = id }));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));

            }
        }

        // GET /listings/my
        [HttpGet("my")]
        [Authorize]
        public async Task<IActionResult> GetMyListings([FromQuery] MyFilteredListingsQuery query)
        {
            try
            {
                var creatorId = User.GetUserId();
                var result = await _listingService.GetByUserIdPagedAsync(query, creatorId);
                return Ok(ApiResponse<PagedResult<GetListingDto>>.SuccessResponse(result));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // GET /listings
        [HttpGet("id")]
        [ServiceFilter(typeof(IncrementViewFilter))] 
        [AllowAnonymous]
        public async Task<IActionResult> GetById([FromQuery] ListingQuery query)
        {
            try
            {
                var listing = await _listingService.GetByIdAsync(query);
                return Ok(ApiResponse<GetListingByIdDto>.SuccessResponse(listing));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        } //TODO Avoid double-counting from same user/IP

        //GET /listings
        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> GetAll([FromQuery] FilteredListingsQuery query)
        {
            try
            {
                var result = await _listingService.GetFilteredAsync(query);
                return Ok(ApiResponse<PagedResult<GetListingDto>>.SuccessResponse(result));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // POST /listings/{id}/photos
        [HttpPost("{id:Guid}/photos")]
        [Authorize]
        public async Task<IActionResult> UploadPhotos(Guid id, List<IFormFile> files)
        {
            try
            {
                if (files.Count == 0)
                    return BadRequest(ApiResponse<string>.ErrorResponse("No files uploaded"));

                var urls = new List<string>();
                foreach (var file in files)
                {
                    var path = $"listings/{id}/{Guid.NewGuid()}{Path.GetExtension(file.FileName)}";
                    var url = await _storageService.UploadAsync(file, path);
                    urls.Add(url);
                }

                return Ok(ApiResponse<List<string>>.SuccessResponse(urls));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // GET /listings/{id}/photos
        [HttpGet("{id:Guid}/photos")]
        [AllowAnonymous]
        public async Task<IActionResult> GetPhotos(Guid id)
        {
            try
            {
                var urls = await _storageService.ListFilesAsync($"listings/{id}");
                return Ok(ApiResponse<List<string>>.SuccessResponse(urls));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        [HttpPut("{id:Guid}/photos")]
        [Authorize]
        public async Task<IActionResult> ReplacePhotos(Guid id, List<IFormFile> files)
        {
            try
            {
                // 1. Отримати поточний список
                var existingUrls = await _storageService.ListFilesAsync($"listings/{id}");

                // 2. Видалити старі фото
                foreach (var url in existingUrls)
                {
                    await _storageService.DeleteAsync(url);
                }

                // 3. Завантажити нові
                var newUrls = new List<string>();
                foreach (var file in files)
                {
                    var path = $"listings/{id}/{Guid.NewGuid()}{Path.GetExtension(file.FileName)}";
                    var url = await _storageService.UploadAsync(file, path);
                    newUrls.Add(url);
                }

                return Ok(ApiResponse<List<string>>.SuccessResponse(newUrls));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // DELETE /listings/{id}/photos/{photoFileName}
        [HttpDelete("{id:Guid}/photos/{photoFileName}")]
        [Authorize]
        public async Task<IActionResult> DeletePhoto(Guid id, string photoFileName)
        {
            try
            {
                var fileUrl = $"/uploads/listings/{id}/{photoFileName}";
                await _storageService.DeleteAsync(fileUrl);
                return Ok(ApiResponse<string>.SuccessResponse($"Deleted {photoFileName}"));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // DELETE /listings
        [HttpDelete]
        [Authorize]
        public async Task<IActionResult> Delete([FromQuery] ListingQuery query)
        {
            try
            {
                await _listingService.DeleteAsync(query);
                return Ok(ApiResponse<string>.SuccessResponse("Deleted"));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // PATCH /listings/status
        [HttpPatch("status")]
        [Authorize]
        public async Task<IActionResult> PatchStatus([FromQuery] ListingQuery query, [FromBody] PatchListingStatusDto dto)
        {
            try
            {
                await _listingService.UpdateStatusAsync(query, dto.DesiredStatus);
                return Ok(ApiResponse<string>.SuccessResponse("Status updated"));
            }
            catch (ListingValidationException validationEx)
            {
                var errors = validationEx.Errors
                    .Where(e => e.MemberNames != null && e.MemberNames.Any())
                    .GroupBy(e => e.MemberNames.First())
                    .ToDictionary(
                        g => g.Key,
                        g => new { message = g.First().ErrorMessage }
                    );

                return BadRequest(ApiResponse<object>.ErrorResponse("Validation failed.", errors));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        [HttpGet("/stats")]
        [AllowAnonymous]
        public async Task<IActionResult> GetListingStats([FromQuery] ListingQuery query)
        {
            try
            {
                var stats = await _listingService.GetStatsAsync(query);
                return Ok(ApiResponse<ListingStatsDto>.SuccessResponse(stats));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        [HttpPut("update")]
        [Authorize]
        public async Task<IActionResult> UpdateListing([FromQuery] ListingQuery query, [FromBody] UpdateListingDto dto)
        {
            try
            {
                await _listingService.UpdateListingAsync(query, dto);
                return Ok(ApiResponse<string>.SuccessResponse("Listing updated"));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

    }
}
