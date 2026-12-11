
using Capstone.DAL.Repository;
using Microsoft.EntityFrameworkCore;

namespace Capstone.API
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            var dbPath = Path.Combine(
            Directory.GetParent(builder.Environment.ContentRootPath)!.FullName,
            "Capstone.DAL",
             "Database",
             "ServiceDeskDB.db"
             );

			builder.Services.AddDbContext<HelpDeskDbContext>(options =>
	             options.UseSqlite($"Data Source={dbPath}"));


			//builder.Services.AddDbContext<HelpDeskDbContext>();

			builder.Services.AddScoped<IRepository, Repository>();


			// ENABLE CORS
			var allowedOrigins = "allowedOrigins";

			builder.Services.AddCors(options =>
			{
				options.AddPolicy(
					name: allowedOrigins,
					policy =>
					{
						policy
							.AllowAnyOrigin()
							.AllowAnyMethod()
							.AllowAnyHeader();
					});
			});





			// Add services to the container.

			builder.Services.AddControllers();
            // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen();

            var app = builder.Build();

			app.UseCors(allowedOrigins);

			// Configure the HTTP request pipeline.
			if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}
