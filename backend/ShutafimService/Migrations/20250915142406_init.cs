using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace ShutafimService.Migrations
{
    /// <inheritdoc />
    public partial class init : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Listings",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    ListedById = table.Column<Guid>(type: "uuid", nullable: false),
                    Status = table.Column<int>(type: "integer", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    Views = table.Column<int>(type: "integer", nullable: true),
                    Impressions = table.Column<int>(type: "integer", nullable: true),
                    RentalType = table.Column<int>(type: "integer", nullable: true),
                    PropertyType = table.Column<int>(type: "integer", nullable: true),
                    ContactMethod = table.Column<int>(type: "integer", nullable: true),
                    Furnished = table.Column<bool>(type: "boolean", nullable: true),
                    AreaM2 = table.Column<double>(type: "double precision", nullable: true),
                    NumberOfRooms = table.Column<double>(type: "double precision", nullable: true),
                    Location = table.Column<string>(type: "text", nullable: true),
                    Price = table.Column<decimal>(type: "numeric", nullable: true),
                    AdditionalPayments = table.Column<decimal>(type: "numeric", nullable: true),
                    Guarantor = table.Column<bool>(type: "boolean", nullable: true),
                    UtilitiesCovered = table.Column<int[]>(type: "integer[]", nullable: true),
                    PhoneNumber = table.Column<string>(type: "text", nullable: true),
                    AgentsInvolved = table.Column<int>(type: "integer", nullable: true),
                    OnlineTour = table.Column<int>(type: "integer", nullable: true),
                    Floor = table.Column<int>(type: "integer", nullable: true),
                    TotalFloors = table.Column<int>(type: "integer", nullable: true),
                    Deposit = table.Column<decimal>(type: "numeric", nullable: true),
                    CheckInDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    CheckOutDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    Shelter = table.Column<int>(type: "integer", nullable: true),
                    RoomsDescription = table.Column<string>(type: "text", nullable: true),
                    RoomDetails = table.Column<Dictionary<string, int>>(type: "jsonb", nullable: true),
                    FurnitureDetails = table.Column<Dictionary<string, bool>>(type: "jsonb", nullable: true),
                    FurnitureDescription = table.Column<string>(type: "text", nullable: true),
                    Amenities = table.Column<int[]>(type: "integer[]", nullable: true),
                    Rules = table.Column<int[]>(type: "integer[]", nullable: true),
                    Description = table.Column<string>(type: "text", nullable: true),
                    Latitude = table.Column<double>(type: "double precision", nullable: true),
                    Longitude = table.Column<double>(type: "double precision", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Listings", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Users",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    AvatarUrl = table.Column<string>(type: "text", nullable: true),
                    JoinDate = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    LastLogin = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    FullName = table.Column<string>(type: "text", nullable: true),
                    Profession = table.Column<string>(type: "text", nullable: true),
                    Location = table.Column<string>(type: "text", nullable: true),
                    Username = table.Column<string>(type: "text", nullable: false),
                    PhoneNumber = table.Column<string>(type: "text", nullable: false),
                    EmailAddress = table.Column<string>(type: "text", nullable: true),
                    PhoneIsVerified = table.Column<bool>(type: "boolean", nullable: false),
                    EmailIsVerified = table.Column<bool>(type: "boolean", nullable: false),
                    DateOfBirth = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    Gender = table.Column<string>(type: "text", nullable: true),
                    InterfaceLanguage = table.Column<string>(type: "text", nullable: true),
                    Description = table.Column<string>(type: "text", nullable: true),
                    IsActiveAccount = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Users", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "UserListingFavourites",
                columns: table => new
                {
                    ClientId = table.Column<Guid>(type: "uuid", nullable: false),
                    ListingId = table.Column<Guid>(type: "uuid", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UserListingFavourites", x => new { x.ClientId, x.ListingId });
                    table.ForeignKey(
                        name: "FK_UserListingFavourites_Listings_ListingId",
                        column: x => x.ListingId,
                        principalTable: "Listings",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_UserListingFavourites_ListingId",
                table: "UserListingFavourites",
                column: "ListingId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "UserListingFavourites");

            migrationBuilder.DropTable(
                name: "Users");

            migrationBuilder.DropTable(
                name: "Listings");
        }
    }
}
