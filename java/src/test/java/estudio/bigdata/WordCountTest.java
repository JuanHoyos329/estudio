package estudio.bigdata;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

class WordCountTest {

    @Test
    @DisplayName("map emite (palabra, 1) en minúscula y separa por símbolos")
    void map() {
        List<Map.Entry<String, Integer>> r = WordCount.map("¡Hola, mundo! Hola año-2024");
        assertEquals(List.of(Map.entry("hola", 1), Map.entry("mundo", 1), Map.entry("hola", 1),
                Map.entry("año", 1), Map.entry("2024", 1)), r);
    }

    @Test
    @DisplayName("map de una línea vacía no emite nada")
    void mapVacio() {
        assertEquals(List.of(), WordCount.map("   ... "));
    }

    @Test
    @DisplayName("shuffle agrupa por clave en orden alfabético")
    void shuffle() {
        Map<String, List<Integer>> r = WordCount.shuffle(List.of(
                Map.entry("b", 1), Map.entry("a", 2), Map.entry("b", 3)));
        assertEquals(List.of("a", "b"), new ArrayList<>(r.keySet()));
        assertEquals(List.of(1, 3), r.get("b"));
    }

    @Test
    @DisplayName("reduce suma los valores")
    void reduce() {
        assertEquals(6, WordCount.reduce("x", List.of(1, 2, 3)));
        assertEquals(0, WordCount.reduce("x", List.of()));
    }

    @Test
    @DisplayName("contar cuenta palabras de varias líneas")
    void contar() {
        Map<String, Long> r = WordCount.contar(List.of("Cali Buga", "buga, PALMIRA buga"));
        assertEquals(Map.of("buga", 3L, "cali", 1L, "palmira", 1L), r);
        assertEquals(List.of("buga", "cali", "palmira"), new ArrayList<>(r.keySet()));
    }

    @Test
    @DisplayName("contar funciona con muchas líneas (parallelStream)")
    void contarGrande() {
        List<String> lineas = Collections.nCopies(20_000, "spark kafka spark");
        Map<String, Long> r = WordCount.contar(lineas);
        assertEquals(40_000L, r.get("spark"));
        assertEquals(20_000L, r.get("kafka"));
    }
}
