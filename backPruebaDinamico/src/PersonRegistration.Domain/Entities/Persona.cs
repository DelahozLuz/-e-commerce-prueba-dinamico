using System.ComponentModel.DataAnnotations;

namespace PersonRegistration.Domain.Entities
{
    public class Persona
    {
        public int Id { get; set; }

        [Required, StringLength(50)]
        public string Documento { get; set; }

        [Required, RegularExpression(@"^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ ]+$")]
        public string Nombres { get; set; }

        [Required, RegularExpression(@"^[a-zA-ZáéíóúÁÉÍÓÚüÜñÑ ]+$")]
        public string Apellidos { get; set; }

        [Required]
        public DateTime FechaNacimiento { get; set; }

        public List<Contacto> Contactos { get; set; } = new();
    }
}
