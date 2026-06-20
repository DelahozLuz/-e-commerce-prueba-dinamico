# PersonRegistration API — Backend

API REST para el registro de personas con múltiples contactos, desarrollada en .NET 9 con arquitectura en capas.

## Tecnologías

| Tecnología | Versión |
|------------|---------|
| .NET | 9.0 |
| ASP.NET Core | 9.0 |
| Entity Framework Core | 9.0.4 |
| SQL Server | (LocalDB / SQLEXPRESS) |
| Swagger / Swashbuckle | 6.6.2 |

## Arquitectura (3 capas + Domain)

```
backPruebaDinamico/
└── src/
    ├── PersonRegistration.Domain          # Entidades del negocio
    ├── PersonRegistration.Infrastructure  # Acceso a datos (DbContext, EF Core)
    ├── PersonRegistration.Services         # Lógica de negocio (servicios)
    └── PersonRegistration.API             # Controladores, DTOs, Program.cs
```

### Capas y responsabilidades

| Capa | Proyecto | Rol |
|------|----------|-----|
| **Domain** | `PersonRegistration.Domain` | Entidades `Persona` y `Contacto` con validaciones |
| **Infrastructure** | `PersonRegistration.Infrastructure` | `AppDbContext`, configuración de EF Core e índices |
| **Services** | `PersonRegistration.Services` | `IPersonaService` / `PersonaService` con validación de negocio |
| **API** | `PersonRegistration.API` | Controladores, DTOs, Swagger, inyección de dependencias |

## Dependencias entre proyectos

```
API → Services → Infrastructure → Domain
  └─────────────────────────────→ Domain
```

## Endpoints

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/personas` | Registrar una persona con sus contactos |

### Ejemplo de request

```json
{
  "documento": "12345678",
  "nombres": "Juan",
  "apellidos": "Pérez",
  "fechaNacimiento": "1995-06-15T00:00:00Z",
  "contactos": [
    { "tipo": "Email", "valor": "juan@email.com" },
    { "tipo": "Teléfono", "valor": "987654321" }
  ]
}
```

## Configuración

La conexión a BD se define en `src/PersonRegistration.API/appsettings.json`:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost\\SQLEXPRESS;Database=Pruebadinamico;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

## Script SQL de la BD

```sql
CREATE TABLE Personas (
    Id INT PRIMARY KEY IDENTITY,
    Documento VARCHAR(50) UNIQUE NOT NULL,
    Nombres VARCHAR(100) NOT NULL,
    Apellidos VARCHAR(100) NOT NULL,
    FechaNacimiento DATE NOT NULL
);

CREATE TABLE Contactos (
    Id INT PRIMARY KEY IDENTITY,
    PersonaId INT NOT NULL FOREIGN KEY REFERENCES Personas(Id),
    Tipo VARCHAR(20) NOT NULL,
    Valor VARCHAR(200) NOT NULL
);
```

## Cómo ejecutar

```powershell
# 1. Restaurar paquetes
dotnet restore

# 2. Crear/actualizar la BD (opcional si ya existe)
dotnet ef database update -s src\PersonRegistration.API

# 3. Ejecutar la API
dotnet run --project src\PersonRegistration.API
```

La API se levanta en `https://localhost:5001` (o el puerto que asigne).  
Swagger disponible en `/swagger` (solo en Development).
