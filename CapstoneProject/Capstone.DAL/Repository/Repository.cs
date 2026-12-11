using Capstone.DAL.Model;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Capstone.DAL.Repository
{
	public class Repository: IRepository
	{
		private readonly HelpDeskDbContext _context;

		public Repository(HelpDeskDbContext context)
		{
			_context = context;
		}

		public bool Authenticate(User user)
		{
			var existingUser = _context.Users
				.FirstOrDefault(u =>
					u.UserName == user.UserName &&
					u.Password == user.Password);

			return existingUser != null;
		}

		public List<ServiceRequest> ViewRequests()
		{
			return _context.ServiceRequests
				.Include(r => r.Status)
				.ToList();
		}

		public List<ServiceRequest> ViewRequests(string userName)
		{
			return _context.ServiceRequests
				.Include(r => r.Status)
				.Where(r => r.RaisedBy == userName)
				.ToList();
		}

		public int RaiseRequest(ServiceRequest newRequest)
		{
			newRequest.RaisedOn = DateTime.Now;
			newRequest.ReqStatus = 1;

			var statusExists = _context.Statuses
				.Any(s => s.StatusId == newRequest.ReqStatus);

			if (!statusExists)
			{
				throw new Exception(
					"StatusId 1 does not exist in the database used by the API."
				);
			}

			_context.ServiceRequests.Add(newRequest);
			_context.SaveChanges();

			return newRequest.RequestId;
		}



		public ServiceRequest GetRequestById(int requestId)
		{
			return _context.ServiceRequests
				.Include(r => r.Status)
				.FirstOrDefault(r => r.RequestId == requestId);
		}



		public bool ReOpenRequest(ServiceRequest request)
		{
			var existingRequest = _context.ServiceRequests
				.FirstOrDefault(r => r.RequestId == request.RequestId);

			if (existingRequest == null)
			{
				return false;
			}

			existingRequest.ReqStatus = 1;
			existingRequest.Justification = request.Justification;

			_context.SaveChanges();

			return true;
		}

		public List<ServiceRequest> GetRequestBySP(string userName)
		{
			return _context.ServiceRequests
				.Include(r => r.Status)
				.Where(r => r.RaisedBy == userName)
				.ToList();
		}

		public bool CloseRequest(int requestId)
		{
			var request = _context.ServiceRequests
				.FirstOrDefault(r => r.RequestId == requestId);

			if (request == null)
			{
				return false;
			}

			request.ReqStatus = 2;

			_context.SaveChanges();

			return true;
		}

		public bool DeleteRequest(int requestId)
		{
			var request = _context.ServiceRequests
				.FirstOrDefault(r => r.RequestId == requestId);

			if (request == null)
			{
				return false;
			}

			_context.ServiceRequests.Remove(request);
			_context.SaveChanges();

			return true;
		}

		public User GetUser(string userName)
		{
			return _context.Users
				.Include(u => u.Role)
				.FirstOrDefault(u => u.UserName == userName);
		}

		public List<ServiceRequest> OpenRequestStatus(ServiceRequest request)
		{

			return _context.ServiceRequests.Include(r => r.Status).Where(r => r.ReqStatus == 1).ToList();


		}
		public List<ServiceRequest> ObjectCreate()
		{
			return _context.ServiceRequests.ToList();
		}
	


	}
}
