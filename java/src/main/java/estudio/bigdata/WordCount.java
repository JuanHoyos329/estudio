package estudio.bigdata;

import java.util.List;
import java.util.Map;

/**
 * Ejercicio 2 · WordCount al estilo MapReduce, fase por fase.
 *
 * Una palabra es una secuencia de letras (incluye tildes y ñ) o dígitos;
 * todo lo demás separa palabras. Las palabras se pasan a minúscula.
 */
public final class WordCount {

    private WordCount() {
    }

    /** Fase map: una línea produce un par (palabra, 1) por cada palabra, en orden de aparición. */
    public static List<Map.Entry<String, Integer>> map(String linea) {
        throw new UnsupportedOperationException("Implementa map");
    }

    /**
     * Fase shuffle: agrupa los valores de cada clave.
     * El mapa debe recorrer las claves en orden alfabético y conservar el orden de los valores.
     */
    public static Map<String, List<Integer>> shuffle(List<Map.Entry<String, Integer>> pares) {
        throw new UnsupportedOperationException("Implementa shuffle");
    }

    /** Fase reduce: suma los valores de una clave. */
    public static int reduce(String clave, List<Integer> valores) {
        throw new UnsupportedOperationException("Implementa reduce");
    }

    /**
     * Todo junto: cuenta las palabras de todas las líneas usando un parallelStream.
     * El resultado debe recorrer las palabras en orden alfabético.
     */
    public static Map<String, Long> contar(List<String> lineas) {
        throw new UnsupportedOperationException("Implementa contar");
    }
}
