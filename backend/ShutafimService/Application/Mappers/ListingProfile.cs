using AutoMapper;
using ShutafimService.Application.DTO.ListingDTO;
using ShutafimService.Application.DTO.UserDTO;
using ShutafimService.Domain.Entities;

namespace ShutafimService.Application.Mappers
{
    public class ListingProfile : Profile
    {
        public ListingProfile() 
        {
            CreateMap<Listing, GetListingDto>()
                .ForMember(dest => dest.ListingId, opt => opt.MapFrom(src => src.Id));
            CreateMap<CreateListingDto, Listing>()
              .ForAllMembers(opts =>
                opts.Condition((src, dest, srcMember) => srcMember != null));
            CreateMap<UpdateListingDto, Listing>()
             .ForAllMembers(opts =>
                opts.Condition((src, dest, srcMember) => srcMember != null));
            CreateMap<Listing, GetListingByIdDto>()
                .IncludeBase<Listing, GetListingDto>();
        }
    }
}
