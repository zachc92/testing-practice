import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from "./index.js";

test('Capitalize the first character in a string.', () => {
    expect(capitalize("capitalize")).toBe("Capitalize");
});

test('Reverse a string', () => {
    expect(reverseString("roombah")).toBe("habmoor");
});

test('Add two numbers together', () => {
    expect(calculator.add(1,3)).toBe(4);
});

test('Subtract two numbers', () => {
    expect(calculator.subtract(4,2)).toBe(2);
});

test('Divide two numbers', () => {
    expect(calculator.divide(10,2)).toBe(5);
});

test('Multiply two numbers', () => {
    expect(calculator.multiply(4,3)).toBe(12);
});

test('Caesar Cipher', () => {
    expect(caesarCipher('room', 3)).toBe('urrp');
});

test('Caesar Cipher retains capitalization', () => {
   expect(caesarCipher('rOOm', 20)).toBe('lIIg');
});

test('Analyze Array Average', () => {
    expect(analyzeArray([1,8,3,4,2,6])).toMatchObject({ average:4, min:1, max:8, length: 6 });
});