import {Capitalize, ReverseString, Calculator, caesarCipher} from "./testing-practice.js";

test('john -> John', () => {
    expect(Capitalize("john")).toBe("John");
});

test('john -> nhoj', () => {
    expect(ReverseString("john")).toBe("nhoj");
});


const calc = new Calculator();

test('add 2 + 2 = 4', () => {
    expect(calc.add(2, 2)).toBe(4);
});

test('subtract 7 - 5 = 2', () => {
    expect(calc.sub(7, 5)).toBe(2);
});

test('multiply 5 * 3 = 15', () => {
    expect(calc.mul(5, 3)).toBe(15);
});

test('divide 8 / 2 = 4', () => {
    expect(calc.div(8, 2)).toBe(4);
});


test('divide 4 / 0 = Infinity', () => {
    expect(calc.div(4, 0)).toBe(Infinity);
});

test('caesarCipher for: I... ate, an apple -> U... mfq, mz mbbxq', () => {
    expect(caesarCipher("I... ate, an apple", 12)).toBe("U... mfq, mz mbbxq");
});