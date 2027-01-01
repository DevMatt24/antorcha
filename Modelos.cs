namespace Antorcha;

public record Par(string Item, string Zona);
public record Punto(string Texto, string Cita);
public record Actividad(string Tipo, string Texto, string Cita, string Explica, string[] Opciones,
    string? Correcta, Par[]? Pares, string[]? Orden, bool Figura);
public record Estacion(string Titulo, string Idea, string Versiculo, string Fallo, Punto[] Puntos, Actividad[] Actividades);
public record Leccion(string Titulo, Estacion[] Estaciones, string[] Reflexiones, string[] Retos);

public class Perfil
{
    public string Nombre { get; set; } = "";
    public DateTime UltimaVisita { get; set; }
    public bool Oscuro { get; set; }
    public Dictionary<int, int> Antorchas { get; set; } = new(); // estación -> 1 a 3
    public Dictionary<int, string> Notas { get; set; } = new();
}
