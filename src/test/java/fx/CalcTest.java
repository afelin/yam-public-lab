package fx;
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;
class CalcTest {
  @Test void adds() { assertEquals(3, Calc.add(1, 2)); }
  @Test void addsZero() { assertEquals(1, Calc.add(1, 0)); }
}
