namespace ShutafimService.Application.DTO.Queries
{
    public class PaginationQuery
    {
        public int Limit { get; set; } = 10;
        public int Offset { get; set; } = 0;
    }
}
