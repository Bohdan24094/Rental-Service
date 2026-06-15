using ShutafimService.Domain.Enums;

namespace ShutafimService.Application.DTO.ListingDTO
{
    public class GetListingDto
    {
        public Guid ListingId { get; set; }
        public RentalType? RentalType { get; set; }
        public PropertyType? PropertyType { get; set; }
        public ContactMethod? ContactMethod { get; set; }
        public bool? Furnished { get; set; }
        public double? AreaM2 { get; set; }
        public double? NumberOfRooms { get; set; }
        public string? Location { get; set; }
        public decimal? Price { get; set; }
        public decimal? AdditionalPayments { get; set; }
        public List<UtilitiesCovered>? UtilitiesCovered { get; set; }
        public bool? Guarantor { get; set; }

        public double? Latitude { get; set; }
        public double? Longitude { get; set; }
        public string? PhoneNumber { get; set; }
        public AgentInvolved? AgentsInvolved { get; set; }
        public OnlineTour? OnlineTour { get; set; }

        public int? Floor { get; set; }
        public int? TotalFloors { get; set; }

        public decimal? Deposit { get; set; }
        public DateTime? CheckInDate { get; set; }
        public DateTime? CheckOutDate { get; set; }

        public ShelterType? Shelter { get; set; }

        public string? RoomsDescription { get; set; }
        public Dictionary<string, int>? RoomDetails { get; set; }
        public Dictionary<string, bool>? FurnitureDetails { get; set; }
        public string? FurnitureDescription { get; set; }
        public List<Amenities>? Amenities { get; set; }
        public List<Rules>? Rules { get; set; }
        public string? Description { get; set; }
        public List<string>? PhotosUrls { get; set; }
        public ListingStatus? Status { get; set; }
    }
}
