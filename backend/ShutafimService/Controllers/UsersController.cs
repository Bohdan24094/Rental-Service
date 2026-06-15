using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ShutafimService.Application.DTO.ListingDTO;
using ShutafimService.Application.DTO.UserDTO;
using ShutafimService.Application.Extensions;
using ShutafimService.Application.Interfaces;
using ShutafimService.Application.Interfaces.Photos;
using ShutafimService.Application.Responses;

namespace ShutafimService.Controllers
{

    [ApiController]
    [Route("users")]
    [Authorize]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;
        private readonly IStorageService _storageService;
        public UsersController(IUserService userService, IStorageService storageService)
        {
            _userService = userService;
            _storageService = storageService;
        }

        // GET /users
        [HttpGet]
        [AllowAnonymous]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                var users = await _userService.GetAllAsync();
                return Ok(ApiResponse<List<GetUserDto>>.SuccessResponse(users));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // GET /users/{id}
        [HttpGet("{id:Guid}")]
        public async Task<IActionResult> GetById(Guid id)
        {
            try
            {
                var user = await _userService.GetByIdAsync(id);
                if (user is null)
                    return NotFound(ApiResponse<string>.ErrorResponse("User not found"));

                return Ok(ApiResponse<GetUserDto>.SuccessResponse(user));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // PUT /users/{id}
        [HttpPut("{id:Guid}")]
        public async Task<IActionResult> Update(Guid id, [FromBody] UpdateUserDto updatedUser)
        {
            try
            {
                await _userService.UpdateAsync(id, updatedUser);
                return Ok(ApiResponse<string>.SuccessResponse("User updated"));
            }
            catch (Exception ex)
            {
                return NotFound(ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // DELETE /users/{id}
        [HttpDelete("{id:Guid}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            try
            {
                await _userService.DeleteAsync(id);
                return Ok(ApiResponse<string>.SuccessResponse("User deleted"));
            }
            catch (Exception ex)
            {
                return NotFound(ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // GET /users/me
        [HttpGet("me")]
        public async Task<IActionResult> GetMe()
        {
            try
            {
                var userId = User.GetUserId();
                var user = await _userService.GetByIdAsync(userId);
                if (user is null)
                    return NotFound(ApiResponse<string>.ErrorResponse("User not found"));

                return Ok(ApiResponse<GetUserDto>.SuccessResponse(user));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // PUT /users/me
        [HttpPut("me")]
        public async Task<IActionResult> UpdateMe([FromBody] UpdateUserDto dto)
        {
            try
            {
                var userId = User.GetUserId();
                await _userService.UpdateAsync(userId, dto);
                return Ok(ApiResponse<string>.SuccessResponse("Profile updated"));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // GET /users/count
        [AllowAnonymous]
        [HttpGet("/users/count")]
        public async Task<IActionResult> GetCount()
        {
            try
            {
                var count = await _userService.GetCountAsync();
                return Ok(ApiResponse<int>.SuccessResponse(count));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        [HttpGet("me/profilecompletion")]
        public async Task<IActionResult> GetProfileCompletion()
        {
            try
            {
                var userId = User.GetUserId();
                var result = await _userService.GetProfileCompletionAsync(userId);
                return Ok(ApiResponse<ProfileCompletionDto>.SuccessResponse(result));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        [HttpGet("me/liked-media")]
        [Authorize]
        public async Task<IActionResult> GetFavouritesListings([FromQuery] int limit = 10, [FromQuery] int offset = 0)
        {
            try
            {
                var clientId = User.GetUserId();
                var result = await _userService.GetFavouritesAsync(clientId, limit, offset);
                return Ok(ApiResponse<PagedResult<GetListingDto>>.SuccessResponse(result));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        [HttpPost("me/liked-media/{listingId:Guid}")]
        [Authorize]
        public async Task<IActionResult> AddListingToFavourites(Guid listingId)
        {
            try
            {
                var clientId = User.GetUserId();
                await _userService.AddToFavouritesAsync(clientId, listingId);
                return Ok(ApiResponse<string>.SuccessResponse("Added to favourites"));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        [HttpDelete("me/liked-media/{listingId:Guid}")]
        [Authorize]
        public async Task<IActionResult>DeleteFromFavourites(Guid listingId)
        {
            try
            {
                var clientId = User.GetUserId();
                await _userService.DeleteFromFavouritesAsync(clientId, listingId);

                return Ok(ApiResponse<string>.SuccessResponse("Listing deleted from favourites"));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        [HttpGet("user/liked-media-ids")]
        [Authorize]
        public async Task<IActionResult> GetFavouritesListingsIds()
        {
            try
            {
                var clientId = User.GetUserId();
                var result = await _userService.GetFavouritesListingsIdsAsync(clientId);
                return Ok(ApiResponse<List<Guid>>.SuccessResponse(result));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // POST /user/avatar
        [HttpPost("/avatar")]
        [Authorize]
        public async Task<IActionResult> UploadPhotos(List<IFormFile> files)
        {
            try
            {
                var clientId = User.GetUserId();

                if (files.Count == 0)
                    return BadRequest(ApiResponse<string>.ErrorResponse("No files uploaded"));

                var urls = new List<string>();
                foreach (var file in files)
                {
                    var path = $"avatars/{clientId}/{Guid.NewGuid()}{Path.GetExtension(file.FileName)}";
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

        // GET /users/avatar
        [HttpGet("avatar")]
        [AllowAnonymous]
        public async Task<IActionResult> GetAvatar()
        {
            try
            {
                var clientId = User.GetUserId();

                var urls = await _storageService.ListFilesAsync($"avatars/{clientId}");
                return Ok(ApiResponse<List<string>>.SuccessResponse(urls));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }

        // DELETE /users/avatar
        [HttpDelete("avatar")]
        [Authorize]
        public async Task<IActionResult> DeletePhoto(string photoFileName)
        {
            try
            {
                var clientId = User.GetUserId();

                var fileUrl = $"/uploads/avatars/{clientId}/{photoFileName}";
                await _storageService.DeleteAsync(fileUrl);
                return Ok(ApiResponse<string>.SuccessResponse($"Deleted {photoFileName}"));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ApiResponse<string>.ErrorResponse(ex.Message));
            }
        }
    }
}
