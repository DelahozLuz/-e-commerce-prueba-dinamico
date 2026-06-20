using System.ComponentModel.DataAnnotations;

namespace PersonRegistration.Domain.Entities
{
    public class Contacto
    {
        public int Id { get; set; }

        [Required]
        public string Tipo { get; set; }

        [Required]
        public string Valor { get; set; }

        public int PersonaId { get; set; }

        public Persona Persona { get; set; }
    }
}
