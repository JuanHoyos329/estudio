package estudio.bigdata;

import java.util.List;
import java.util.Map;

/**
 * Ejercicio 3 · Sesionización de eventos (procesamiento clásico de logs).
 *
 * Una sesión es una secuencia de eventos del mismo usuario en la que entre
 * dos eventos consecutivos pasan como máximo {@code inactividadSegundos}.
 * Si pasan más, empieza una sesión nueva.
 */
public final class Sesiones {

    /** Un evento de un usuario en un instante (segundos desde el inicio del día). */
    public record Evento(String usuario, long segundo) {
    }

    /** Una sesión: usuario, inicio, fin (segundos) y número de eventos. */
    public record Sesion(String usuario, long inicio, long fin, int eventos) {

        public long duracion() {
            return fin - inicio;
        }
    }

    private Sesiones() {
    }

    /**
     * Agrupa los eventos (que pueden venir desordenados y mezclados entre usuarios)
     * en sesiones. Devuelve un mapa usuario → lista de sesiones en orden de inicio.
     * El mapa debe recorrer los usuarios en orden alfabético.
     */
    public static Map<String, List<Sesion>> sesionizar(List<Evento> eventos, long inactividadSegundos) {
        throw new UnsupportedOperationException("Implementa sesionizar");
    }

    /** Duración promedio de las sesiones de todos los usuarios (0.0 si no hay sesiones). */
    public static double duracionPromedio(Map<String, List<Sesion>> sesiones) {
        throw new UnsupportedOperationException("Implementa duracionPromedio");
    }
}
