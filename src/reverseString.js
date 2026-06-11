export default function reverseString(string) {
    if(typeof string !== "string") {
        throw new Error("not String");
    }
    return string.split("").reverse().join("");
}