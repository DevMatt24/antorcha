namespace Antorcha;

public record Pregunta(string Texto, string[] Opciones, string Correcta);
// Tipo: "elegir" usa Preguntas; "ordenar" usa Orden (en el orden correcto)
public record Estacion(string Titulo, string Tipo, string[] Aprende, string Ayuda, string Fallo,
    Pregunta[]? Preguntas, string[]? Orden);
public record Leccion(string Titulo, Estacion[] Estaciones, string[] Reflexiones, string[] Retos);

public class Perfil
{
    public string Nombre { get; set; } = "";
    public DateTime UltimaVisita { get; set; }
    public bool Oscuro { get; set; }
    public Dictionary<int, int> Antorchas { get; set; } = new(); // estación -> 1 a 3
    public Dictionary<int, string> Notas { get; set; } = new();
}
