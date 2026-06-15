using ShutafimService.Application.DTO.UserDTO;

namespace ShutafimService.Application.DTO.ListingDTO
{
    public class GetListingByIdDto : GetListingDto
    {
        public ContactInformantionUserDto? ContactInformantionUser { get; set; }
    }
}
