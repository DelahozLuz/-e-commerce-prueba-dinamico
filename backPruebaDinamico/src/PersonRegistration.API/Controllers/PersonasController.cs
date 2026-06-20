using Microsoft.AspNetCore.Mvc;
using PersonRegistration.API.DTOs;
using PersonRegistration.Services.Interfaces;

namespace PersonRegistration.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PersonasController : ControllerBase
    {
        private readonly IPersonaService _personaService;

        public PersonasController(IPersonaService personaService)
        {
            _personaService = personaService;
        }

        [HttpPost]
        public IActionResult Registrar([FromBody] CrearPersonaDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(ModelState);

            var persona = dto.ToEntity();
            var (success, errors) = _personaService.RegistrarPersona(persona);

            if (!success)
                return BadRequest(new { errors });

            return Ok(new { mensaje = "Persona registrada exitosamente." });
        }
    }
}
