using PersonRegistration.Domain.Entities;
using PersonRegistration.Infrastructure.Data;
using PersonRegistration.Services.Interfaces;

namespace PersonRegistration.Services
{
    public class PersonaService : IPersonaService
    {
        private readonly AppDbContext _context;

        public PersonaService(AppDbContext context)
        {
            _context = context;
        }

        public (bool Success, string[] Errors) RegistrarPersona(Persona p)
        {
            var errors = new List<string>();

            if (_context.Personas.Any(x => x.Documento == p.Documento))
                errors.Add("El documento ya existe.");

            if (p.Contactos == null || p.Contactos.Count == 0)
                errors.Add("Se requiere al menos un contacto.");

            if (errors.Count > 0)
                return (false, errors.ToArray());

            _context.Personas.Add(p);
            _context.SaveChanges();

            return (true, Array.Empty<string>());
        }
    }
}
