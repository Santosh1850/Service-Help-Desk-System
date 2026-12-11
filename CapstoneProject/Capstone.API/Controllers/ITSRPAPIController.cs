using Capstone.DAL.Model;
using Capstone.DAL.Repository;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Capstone.API.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class ITSRPAPIController : ControllerBase
	{
		private readonly IRepository _repository;

		public ITSRPAPIController(IRepository repository)
		{
			_repository = repository;
		}


		[HttpGet("Authenticate")]
		public IActionResult Authenticate(string userName, string password)
		{
			var user = new User
			{
				UserName = userName,
				Password = password
			};

			var isAuthenticated = _repository.Authenticate(user);

			if (!isAuthenticated)
			{
				return NotFound();
			}

			var authenticatedUser = _repository.GetUser(userName);

			return Ok(authenticatedUser);
		}


		[HttpGet("GetAllRequest")]
		public IActionResult GetAllRequest()
		{
			var requests = _repository.ViewRequests();

			if (requests == null || requests.Count == 0)
			{
				return NotFound();
			}

			return Ok(requests);
		}

		[HttpGet("GetRequestsByUserName")]
		public IActionResult GetRequestsByUN(string userName)
		{
			var requests = _repository.ViewRequests(userName);

			if (requests == null || requests.Count == 0)
			{
				return NotFound();
			}

			return Ok(requests);
		}


		[HttpPost("reopen")]
		public IActionResult ReOpenRequest(ServiceRequest request)
		{
			if (!ModelState.IsValid)
			{
				return BadRequest(ModelState);
			}

			var result = _repository.ReOpenRequest(request);

			if (!result)
			{
				return NotFound();
			}

			var updatedRequest = _repository.GetRequestById(request.RequestId);

			return Ok(updatedRequest);
		}


		[HttpPost("CreateNewSerRequest")]
		public IActionResult Post(ServiceRequest newRequest)
		{
			if (!ModelState.IsValid)
			{
				return BadRequest(ModelState);
			}

			var requestId = _repository.RaiseRequest(newRequest);

			return CreatedAtAction(
				nameof(GetRequestById),
				new { reqId = requestId },
				newRequest);
		}

		[HttpGet("GetRequestById")]
		public ServiceRequest GetRequestById(int reqId)
		{
			return _repository.GetRequestById(reqId);
		}


		[HttpGet("CloseRequest")]
		public IActionResult CloseRequest(int id)
		{
			var result = _repository.CloseRequest(id);

			if (!result)
			{
				return NotFound();
			}

			return Ok();
		}


		[HttpGet("Delete")]
		public IActionResult Delete(int id)
		{
			var result = _repository.DeleteRequest(id);

			if (!result)
			{
				return NotFound();
			}

			return Ok();
		}

	}
}
