using Ocelot.DependencyInjection;
using Ocelot.Middleware;

namespace ShutafimGatewayAPI
{
    public class Program
    {
        public static async Task Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            builder.Configuration.AddJsonFile("ocelot.json", optional: false, reloadOnChange: true);
            builder.Services.AddOcelot();

            var app = builder.Build();
            await app.UseOcelot();

            app.Use(async (context, next) =>
            {
                Console.WriteLine($"[GATEWAY] {context.Request.Method} {context.Request.Path}");
                await next();
            });

            app.Run();
        }
    }
}
