package estudio.bigdata;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class VentasTest {

    private static final List<Venta> VENTAS = List.of(
            new Venta("Cali", "agua", 10, 2.5),
            new Venta("Buga", "arroz", 5, 3.2),
            new Venta("Cali", "manta", 1, 40.0),
            new Venta("Palmira", "agua", 4, 2.5),
            new Venta("Cali", "arroz", 3, 3.2),
            new Venta("Buga", "jugo", 5, 4.0));

    @Test
    @DisplayName("totalPorCiudad suma montos por ciudad")
    void totalPorCiudad() {
        Map<String, Double> r = Ventas.totalPorCiudad(VENTAS);
        assertEquals(36.0, r.get("Buga"), 1e-9);
        assertEquals(74.6, r.get("Cali"), 1e-9);
        assertEquals(10.0, r.get("Palmira"), 1e-9);
    }

    @Test
    @DisplayName("totalPorCiudad recorre las ciudades en orden alfabético")
    void totalPorCiudadOrdenado() {
        assertEquals(List.of("Buga", "Cali", "Palmira"), new ArrayList<>(Ventas.totalPorCiudad(VENTAS).keySet()));
    }

    @Test
    @DisplayName("topProductos ordena por unidades y desempata alfabéticamente")
    void topProductos() {
        assertEquals(List.of("agua", "arroz", "jugo"), Ventas.topProductos(VENTAS, 3));
        assertEquals(List.of("agua"), Ventas.topProductos(VENTAS, 1));
    }

    @Test
    @DisplayName("ticketPromedio calcula el monto medio por línea")
    void ticketPromedio() {
        assertEquals((25.0 + 40.0 + 9.6) / 3, Ventas.ticketPromedio(VENTAS, "Cali"), 1e-9);
        assertEquals(0.0, Ventas.ticketPromedio(VENTAS, "Tuluá"), 1e-9);
    }

    @Test
    @DisplayName("ciudadesSobre filtra por monto total")
    void ciudadesSobre() {
        assertEquals(List.of("Buga", "Cali"), Ventas.ciudadesSobre(VENTAS, 20.0));
        assertEquals(List.of(), Ventas.ciudadesSobre(VENTAS, 1000.0));
    }
}
