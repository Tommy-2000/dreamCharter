using Microsoft.AspNetCore.Mvc;

// For more information on enabling Web API for empty projects, visit https://go.microsoft.com/fwlink/?LinkID=397860

namespace dreamCharter.Documents.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CoverLetterController : ControllerBase
    {
        // GET: api/<CoverLetterController>
        [HttpGet]
        public IEnumerable<string> Get()
        {
            return new string[] { "value1", "value2" };
        }

        // GET api/<CoverLetterController>/5
        [HttpGet("{id}")]
        public string Get(int id)
        {
            return "value";
        }

        // POST api/<CoverLetterController>
        [HttpPost]
        public void Post([FromBody] string value)
        {
        }

        // PUT api/<CoverLetterController>/5
        [HttpPut("{id}")]
        public void Put(int id, [FromBody] string value)
        {
        }

        // DELETE api/<CoverLetterController>/5
        [HttpDelete("{id}")]
        public void Delete(int id)
        {
        }
    }
}
