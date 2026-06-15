namespace ShutafimService.Domain.Entities
{
    public class ContactInformationUser
    {
        public Guid UserId { get; set; }
        public string? FullName { get; set; }
        public string? PhoneNumber { get; set; }
        public DateTime? JoinDate { get; set; }
        public string? AvatarUrl { get; set; }
    }
}
