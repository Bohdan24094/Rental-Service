using Bogus;
using ShutafimService.Domain.Entities;
using ShutafimService.Domain.Enums;

namespace ShutafimService.Infrastructure.DbContexts.DataSeeder
{
    public class DataSeeder
    {
        private static readonly string _basePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "uploads");
        private static readonly string _publicUrlPrefix = "/uploads";
        public static async Task SeedAsync(ShutafimDbContext context)
        {
            if (context.Users.Any() || context.Listings.Any()) return;

            var faker = new Faker("en");

            // Generate users
            var users = new List<User>();
            for (int i = 0; i < 67; i++)
            {
                var user = new User
                {
                    Id = Guid.NewGuid(),
                    FullName = faker.Name.FullName(),
                    Username = faker.Internet.UserName(),
                    PhoneNumber = faker.Phone.PhoneNumber("###########"),
                    EmailAddress = faker.Internet.Email(),
                    AvatarUrl = faker.Internet.Avatar(),
                    Description = faker.Lorem.Sentence(),
                    Location = faker.Address.City(),
                    JoinDate = faker.Date.Past(2).ToUniversalTime(),
                    LastLogin = faker.Date.Recent(10).ToUniversalTime(),
                    DateOfBirth = faker.Date.Past(30, DateTime.Today.AddYears(-18)).ToUniversalTime(),
                    Gender = faker.PickRandom("Male", "Female", "Other"),
                    InterfaceLanguage = faker.PickRandom("en", "he", "ru"),
                    IsActiveAccount = true,
                    PhoneIsVerified = true,
                    EmailIsVerified = faker.Random.Bool()
                };
                users.Add(user);
            }

            var listings = new List<Listing>();
            var userIndex = 0;

            for (int i = 0; i < 200; i++)
            {
                var listedBy = users[userIndex++ % users.Count];

                var listing = new Listing
                {
                    Id = Guid.NewGuid(),
                    ListedById = listedBy.Id,
                    Status = (ListingStatus)faker.Random.Int(0, 2),
                    CreatedAt = DateTime.UtcNow,
                    RentalType = faker.PickRandom<RentalType>(),
                    PropertyType = faker.PickRandom<PropertyType>(),
                    ContactMethod = faker.PickRandom<ContactMethod>(),
                    Furnished = faker.Random.Bool(),
                    AreaM2 = Math.Round(faker.Random.Double(15, 150), 1),
                    NumberOfRooms = faker.Random.Int(1, 6),
                    Location = faker.Address.City(),
                    Price = Math.Round(faker.Random.Decimal(1500, 15000), 1),
                    AdditionalPayments = Math.Round(faker.Random.Decimal(200, 1000), 1),
                    Guarantor = faker.Random.Bool(),
                    PhoneNumber = listedBy.PhoneNumber,
                    AgentsInvolved = faker.PickRandom<AgentInvolved>(),
                    OnlineTour = faker.PickRandom<OnlineTour>(),
                    Floor = faker.Random.Int(0, 20),
                    TotalFloors = faker.Random.Int(1, 25),
                    Deposit = Math.Round(faker.Random.Decimal(1000, 10000), 1),
                    CheckInDate = faker.Date.Future().ToUniversalTime(),
                    CheckOutDate = faker.Date.Future().AddMonths(6).ToUniversalTime(),
                    Shelter = faker.PickRandom<ShelterType>(),
                    RoomsDescription = faker.Lorem.Sentence(),
                    FurnitureDescription = faker.Lorem.Sentence(),
                    RoomDetails = new Dictionary<string, int>
                    {
                        ["Bedroom"] = faker.Random.Int(1, 3),
                        ["Living room"] = 1,
                        ["Kitchen"] = 1,
                        ["Bathroom"] = 1,
                        ["Toilet"] = 1
                    },
                    FurnitureDetails = new Dictionary<string, bool>
                    {
                        ["Sofa"] = true,
                        ["Armchair"] = true,
                        ["Bed"] = true,
                        ["Wardrobe/Closet"] = faker.Random.Bool()
                    },
                    Amenities = (List<Amenities>)faker.Make(3, () => faker.PickRandom<Amenities>()),
                    Rules = (List<Rules>)faker.Make(2, () => faker.PickRandom<Rules>()),
                    Description = faker.Lorem.Paragraph(),
                    Latitude = faker.Address.Latitude(),
                    Longitude = faker.Address.Longitude()
                };
                var listingId = listing.Id; 

                await CopySamplePhotosAsync(listingId, 5);

                listings.Add(listing);
            }

            await context.Users.AddRangeAsync(users);
            await context.Listings.AddRangeAsync(listings);
            await context.SaveChangesAsync();
        }
    
    public static async Task CopySamplePhotosAsync(Guid listingId, int count = 5)
        {
            var samplePhotosPath = Path.Combine(_basePath, "SamplePhotos");

            if (!Directory.Exists(samplePhotosPath))
                throw new DirectoryNotFoundException("SamplePhotos folder not found.");

            var allSamplePhotos = Directory.GetFiles(samplePhotosPath);
            if (allSamplePhotos.Length == 0)
                throw new Exception("No sample photos found to seed.");

            var listingFolder = Path.Combine(_basePath, "listings", listingId.ToString());
            Directory.CreateDirectory(listingFolder);

            var random = new Random();
            var selected = allSamplePhotos.OrderBy(_ => random.Next()).Take(count).ToList();
            var urls = new List<string>();

            foreach (var samplePath in selected)
            {
                var fileName = $"{Guid.NewGuid()}{Path.GetExtension(samplePath)}";
                var destPath = Path.Combine(listingFolder, fileName);

                await using var sourceStream = File.OpenRead(samplePath);
                await using var destStream = File.Create(destPath);
                await sourceStream.CopyToAsync(destStream);

                var relativePath = $"listings/{listingId}/{fileName}".Replace("\\", "/");
                urls.Add($"{_publicUrlPrefix}/{relativePath}");
            }
        }
    }
}