using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Model
{
	public class User
	{
		[Key]
		[StringLength(20)]
		public string UserName { get; set; }

		[Required]
		[MinLength(8)]
		[MaxLength(20)]
		public string Password { get; set; }

		[Required]
		public DateTime CreatedOn { get; set; } = DateTime.Now;

		[ForeignKey(nameof(Role))]
		public int RoleId { get; set; }

		public Role Role { get; set; }
	}
}
