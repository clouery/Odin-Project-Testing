import { calculator } from "./calculator.js";


test("non string", () => {
    expect(() => calculator(123)).toThrow(Error);
});

test("non valid characters", () => {
    expect(() => calculator("$")).toThrow(Error);
});

test("divide denominator 0", () => {
    expect( () => calculator("1/0")).toThrow(Error);
});

test("adds two numbers", () => {
    expect(calculator("2+3")).toBe(5);
});

test("subtracts two numbers", () => {
    expect(calculator("5-2")).toBe(3);
});

test("multiplies two numbers", () => {
    expect(calculator("4*3")).toBe(12);
});

test("divides two numbers", () => {
    expect(calculator("10/2")).toBe(5);
});

test("throws when operator is missing", () => {
    expect(() => calculator("123")).toThrow();
});

test("throws when first operand is missing", () => {
    expect(() => calculator("+3")).toThrow();
});

test("throws when second operand is missing", () => {
    expect(() => calculator("3+")).toThrow();
});

test("throws on multiple operators", () => {
    expect(() => calculator("3++4")).toThrow();
});