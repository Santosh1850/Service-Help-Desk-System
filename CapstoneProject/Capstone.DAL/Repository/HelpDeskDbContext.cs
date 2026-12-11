using Capstone.DAL.Model;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Repository
{
	public class HelpDeskDbContext:DbContext
	{
		public HelpDeskDbContext(DbContextOptions<HelpDeskDbContext> options): base(options)
		{
		}

		public class HelpDeskDbContextFactory :
		   IDesignTimeDbContextFactory<HelpDeskDbContext>
		{
			public HelpDeskDbContext CreateDbContext(string[] args)
			{
				var options = new DbContextOptionsBuilder<HelpDeskDbContext>()
					.UseSqlite("Data Source=Database\\ServiceDeskDB.db")
					.Options;

				return new HelpDeskDbContext(options);
			}
		}

		public DbSet<Role> Roles { get; set; }

		public DbSet<User> Users { get; set; }

		public DbSet<ServiceRequest> ServiceRequests { get; set; }

		public DbSet<Status> Statuses { get; set; }


		protected override void OnModelCreating(
		   ModelBuilder modelBuilder
	   )
		{
			base.OnModelCreating(modelBuilder);


			// Seed Role data
			modelBuilder.Entity<Role>().HasData(

				new Role
				{
					RoleId = 1,
					RoleName = "Admin"
				},

				new Role
				{
					RoleId = 2,
					RoleName = "User"
				}
			);


			// Seed Status data
			modelBuilder.Entity<Status>().HasData(

				new Status
				{
					StatusId = 1,
					Description = "New"
				},

				new Status
				{
					StatusId = 2,
					Description = "Closed"
				}
			);


			// Seed User data
			modelBuilder.Entity<User>().HasData(

				new User
				{
					UserName = "admin",
					Password = "admin123",
					CreatedOn = new DateTime(
						2026,
						1,
						1
					),
					RoleId = 1
				},

				new User
				{
					UserName = "User",
					Password = "User123",
					CreatedOn = new DateTime(
						2026,
						1,
						1
					),
					RoleId = 2
				}
			);
		}



	}
}
