using PersonRegistration.Domain.Entities;

namespace PersonRegistration.Services.Interfaces
{
    public interface IPersonaService
    {
        (bool Success, string[] Errors) RegistrarPersona(Persona persona);
    }
}
