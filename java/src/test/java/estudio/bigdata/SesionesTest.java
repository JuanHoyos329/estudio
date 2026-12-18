package estudio.bigdata;

import static org.junit.jupiter.api.Assertions.assertEquals;

import estudio.bigdata.Sesiones.Evento;
import estudio.bigdata.Sesiones.Sesion;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class SesionesTest {

    private static final List<Evento> EVENTOS = List.of(
            new Evento("eva", 100), new Evento("ana", 10), new Evento("ana", 50),
            new Evento("eva", 2000), new Evento("ana", 2000), new Evento("ana", 30),
            new Evento("eva", 2500), new Evento("ana", 2100));

    @Test
    @DisplayName("sesionizar corta por inactividad y ordena eventos desordenados")
    void sesionizar() {
        Map<String, List<Sesion>> r = Sesiones.sesionizar(EVENTOS, 1800);
        assertEquals(List.of(new Sesion("ana", 10, 50, 3), new Sesion("ana", 2000, 2100, 2)), r.get("ana"));
        assertEquals(List.of(new Sesion("eva", 100, 100, 1), new Sesion("eva", 2000, 2500, 2)), r.get("eva"));
    }

    @Test
    @DisplayName("sesionizar recorre los usuarios en orden alfabético")
    void ordenUsuarios() {
        assertEquals(List.of("ana", "eva"), new ArrayList<>(Sesiones.sesionizar(EVENTOS, 1800).keySet()));
    }

    @Test
    @DisplayName("con inactividad pequeña hay más sesiones")
    void inactividadPequena() {
        Map<String, List<Sesion>> r = Sesiones.sesionizar(EVENTOS, 30);
        assertEquals(3, r.get("ana").size());
        assertEquals(3, r.get("eva").size());
    }

    @Test
    @DisplayName("duracionPromedio")
    void duracionPromedio() {
        Map<String, List<Sesion>> r = Sesiones.sesionizar(EVENTOS, 1800);
        assertEquals((40 + 100 + 0 + 500) / 4.0, Sesiones.duracionPromedio(r), 1e-9);
        assertEquals(0.0, Sesiones.duracionPromedio(Map.of()), 1e-9);
    }
}
