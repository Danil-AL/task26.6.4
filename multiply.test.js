const multiply = require("/multiply");
// тест с полложительными числами
describe("Функция умножения", () => {
  test("умножаем 2 на 3", () => {
    expect(multiply(2, 3)).toBe(6);
  });

  // тест с отрицательными числами
  test("умножаем 5 на -5", () => {
    expect(multiply(5, -5)).toBe(-25);
  });
});
