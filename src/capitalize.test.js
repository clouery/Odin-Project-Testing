import capitalize from "./capitalize";

test("non letters", () => {
    expect(() => capitalize("123")).toThrow('non letter characters in the string!');
});
