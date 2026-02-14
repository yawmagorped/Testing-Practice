import {Capitalize} from "./testing-practice.js";

test('john -> John', () => {
    expect(Capitalize("john")).toBe("John");
})