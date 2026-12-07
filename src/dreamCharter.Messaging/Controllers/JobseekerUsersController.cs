using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace dreamCharter.Messaging.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class JobseekerUsersController : ControllerBase
    {
        // GET: api/<JobseekerUsersController>
        [HttpGet]
        public IEnumerable<string> Get()
        {
            return new string[] { "value1", "value2" };
        }

        // GET api/<JobseekerUsersController>/5
        [HttpGet("{id}")]
        public string Get(int id)
        {
            return "value";
        }

        // POST api/<JobseekerUsersController>
        [HttpPost]
        public void Post([FromBody] string value)
        {
        }

        // PUT api/<JobseekerUsersController>/5
        [HttpPut("{id}")]
        public void Put(int id, [FromBody] string value)
        {
        }

        // DELETE api/<JobseekerUsersController>/5
        [HttpDelete("{id}")]
        public void Delete(int id)
        {
        }
    }
}
