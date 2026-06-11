import reverseString from "./reverseString";

test("reverses normal string", () => {
    expect(reverseString("hello")).toBe("olleh");
});

test("reverses empty string", () => {
    expect(reverseString("")).toBe("");
});

test("reverses a string with spaces", () => {
    expect(reverseString("hello world")).toBe("dlrow olleh");
});

test("throws on non-string input", () => {
    expect(() => reverseString(123)).toThrow("not String");
});