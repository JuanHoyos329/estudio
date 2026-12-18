package estudio.bigdata;

import java.util.List;
import java.util.Map;

/**
 * Ejercicio 1 · Agregaciones con la Streams API.
 *
 * Reemplaza cada "throw new UnsupportedOperationException" por tu implementación.
 * Las pruebas están en src/test/java/estudio/bigdata/VentasTest.java.
 */
public final class Ventas {

    private Ventas() {
    }

    /**
     * Monto total (cantidad × precio) por ciudad.
     * El mapa devuelto debe recorrer las ciudades en orden alfabético.
     */
    public static Map<String, Double> totalPorCiudad(List<Venta> ventas) {
        throw new UnsupportedOperationException("Implementa totalPorCiudad");
    }

    /**
     * Los n productos con más unidades vendidas, de mayor a menor.
     * En empate de unidades, orden alfabético del producto.
     */
    public static List<String> topProductos(List<Venta> ventas, int n) {
        throw new UnsupportedOperationException("Implementa topProductos");
    }

    /**
     * Ticket promedio (monto promedio por línea) de una ciudad.
     * Si la ciudad no tiene ventas, devuelve 0.0.
     */
    public static double ticketPromedio(List<Venta> ventas, String ciudad) {
        throw new UnsupportedOperationException("Implementa ticketPromedio");
    }

    /**
     * Ciudades cuyo monto total supera el umbral, en orden alfabético.
     */
    public static List<String> ciudadesSobre(List<Venta> ventas, double umbral) {
        throw new UnsupportedOperationException("Implementa ciudadesSobre");
    }
}
