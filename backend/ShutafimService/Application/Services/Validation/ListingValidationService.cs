using ShutafimService.Application.Interfaces.Photos;
using ShutafimService.Application.Interfaces.Validation;
using ShutafimService.Application.Services.Validation.Extensions;
using ShutafimService.Domain.Entities;
using ShutafimService.Domain.Enums;
using System.ComponentModel.DataAnnotations;

namespace ShutafimService.Application.Services.Validation
{
    public class ListingValidationService : IListingValidation
    {
        private readonly IStorageService _storageService;
        public ListingValidationService(IStorageService storageService)
        {
            _storageService = storageService;
        }
        public async Task<List<ValidationResult>> ValidateListingBeforeActivation(Listing listing)
        {
            var results = new List<ValidationResult>();

            results.AddEnumValidation(listing.RentalType, nameof(listing.RentalType));

            results.AddEnumValidation(listing.PropertyType, nameof(listing.PropertyType));

            results.AddEnumValidation(listing.ContactMethod, nameof(listing.ContactMethod), false);

            if (listing.AreaM2 <= 0)
                results.Add(new ValidationResult("Area in m² must be greater than 0.", [nameof(listing.AreaM2)]));

            if (listing.NumberOfRooms <= 0)
                results.Add(new ValidationResult("Number of rooms must be greater than 0.", [nameof(listing.NumberOfRooms)]));

            if (string.IsNullOrWhiteSpace(listing.Location))
                results.Add(new ValidationResult("Location is required.", [nameof(listing.Location)]));

            if (listing.Price <= 0)
                results.Add(new ValidationResult("Price must be greater than 0.", [nameof(listing.Price)]));

            if (string.IsNullOrWhiteSpace(listing.PhoneNumber))
                results.Add(new ValidationResult("Phone number is required.", [nameof(listing.PhoneNumber)]));

            results.AddEnumValidation(listing.AgentsInvolved, nameof(listing.AgentsInvolved));

            results.AddEnumValidation(listing.OnlineTour, nameof(listing.OnlineTour));

            if (listing.Floor == null)
                results.Add(new ValidationResult("Floor is required.", [nameof(listing.Floor)]));

            if (listing.CheckInDate == default)
                results.Add(new ValidationResult("Check-in date is required.", [nameof(listing.CheckInDate)]));

            results.AddEnumValidation(listing.Shelter, nameof(listing.Shelter), false);

            //if (listing.RoomsDescription == null || !listing.RoomsDescription.Any())
            //    results.Add(new ValidationResult("Rooms description is required.", [nameof(listing.RoomsDescription)]));

            //if (listing.RoomDetails == null || listing.RoomDetails.All(kvp => kvp.Value == 0))
            //    results.Add(new ValidationResult("At least one room must be specified in room details.", [nameof(listing.RoomDetails)]));

            //if (listing.FurnitureDetails == null || listing.FurnitureDetails.All(kvp => kvp.Value == false))
            //    results.Add(new ValidationResult("At least one furniture item must be present.", [nameof(listing.FurnitureDetails)]));

            if (string.IsNullOrWhiteSpace(listing.Description))
                results.Add(new ValidationResult("Description is required.", [nameof(listing.Description)]));

            if (listing.Guarantor == null)
                results.Add(new ValidationResult("Guarantor field must be specified.", [nameof(listing.Guarantor)]));

            results.AddEnumListValidation<Rules>(listing.Rules, nameof(Listing.Rules), required: false);

            results.AddEnumListValidation<UtilitiesCovered>(listing.UtilitiesCovered, nameof(Listing.UtilitiesCovered), required: false);

            results.AddEnumListValidation<Amenities>(listing.Amenities, nameof(Listing.Amenities), required: false);

            if (!await HasPhotosAsync(listing.Id))
                results.Add(new ValidationResult("At least one photo must be uploaded before activation.", ["Photos"]));

            return await Task.FromResult(results);
        }

        private async Task<bool> HasPhotosAsync(Guid listingId)
        {
            var files = await _storageService.ListFilesAsync($"listings/{listingId}");
            return files != null && files.Any();
        }

    }
}
