package estudio.bigdata;

/** Una línea de venta. Ya está lista: es un record (datos inmutables). */
public record Venta(String ciudad, String producto, int cantidad, double precio) {

    /** Monto de la línea: cantidad × precio. */
    public double monto() {
        return cantidad * precio;
    }
}
