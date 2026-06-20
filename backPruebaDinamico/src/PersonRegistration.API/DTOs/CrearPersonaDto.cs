using System.ComponentModel.DataAnnotations;
using PersonRegistration.Domain.Entities;

namespace PersonRegistration.API.DTOs
{
    public class CrearPersonaDto
    {
        [Required, StringLength(50)]
        public string Documento { get; set; }

        [Required, RegularExpression(@"^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ ]+$")]
        public string Nombres { get; set; }

        [Required, RegularExpression(@"^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ ]+$")]
        public string Apellidos { get; set; }

        [Required]
        public DateTime FechaNacimiento { get; set; }

        [Required, MinLength(1)]
        public List<CrearContactoDto> Contactos { get; set; } = new();

        public Persona ToEntity()
        {
            return new Persona
            {
                Documento = Documento,
                Nombres = Nombres,
                Apellidos = Apellidos,
                FechaNacimiento = FechaNacimiento,
                Contactos = Contactos.Select(c => c.ToEntity()).ToList()
            };
        }
    }

    public class CrearContactoDto
    {
        [Required]
        public string Tipo { get; set; }

        [Required]
        public string Valor { get; set; }

        public Contacto ToEntity()
        {
            return new Contacto
            {
                Tipo = Tipo,
                Valor = Valor
            };
        }
    }
}
