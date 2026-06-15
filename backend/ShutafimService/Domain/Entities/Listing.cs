using ShutafimService.Domain.Enums;
using System.ComponentModel.DataAnnotations;

namespace ShutafimService.Domain.Entities
{
    public class Listing
    {
        public Guid Id { get; set; }

        // Required FK
        public Guid ListedById { get; set; }

        // System fields
        public ListingStatus Status { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

        public int? Views { get; set; } = 0;
        public int? Impressions { get; set; } = 0;

        public RentalType? RentalType { get; set; }
        public PropertyType? PropertyType { get; set; }
        public ContactMethod? ContactMethod { get; set; }
        public bool? Furnished { get; set; }
        public double? AreaM2 { get; set; }
        public double? NumberOfRooms { get; set; }
        public string? Location { get; set; } = string.Empty;
        public decimal? Price { get; set; }
        public decimal? AdditionalPayments { get; set; }
        public bool? Guarantor { get; set; }

        public List<UtilitiesCovered>? UtilitiesCovered { get; set; }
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

        [Range(-90, 90)]
        public double? Latitude { get; set; }

        [Range(-180, 180)]
        public double? Longitude { get; set; }
    }
}
