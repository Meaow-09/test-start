import {sayHello} from "../src";
import {describe, expect, it} from "vitest";
import {ERROR_MESSAGES} from "../src/assets/error-messages";


describe("testing sayHello fn", () => {
    it("should return 'Hello Bob' when 'sayHello' is called",
        () => {
            const result = sayHello("Bob");
            expect(result).toBe("Hello BOB");
        });

    it.each([
        [12, "this ia a number"],
        [null, "this is a null value"],
        [undefined, "undefined value"],
        [{name: "Bob", address: "94270"}, "an object"],
        [["Alice", "Bob"], "an array"],
        [true, "a boolean value"]
    ])("throws an error when wrong data is passed: %s, %s", (input: unknown, _description: string) => {
        expect(() => sayHello(input)).toThrow(ERROR_MESSAGES.stringError);
    })

    // it("should throw an error if I provide a number", () => {
    //     expect(() => sayHello(12)).toThrow(ERROR_MESSAGES.stringError);
    // });
    // it("should throw an error if I provide an object", () => {
    //     expect(() => sayHello({name: "Bob", address: "94270"})).toThrow(ERROR_MESSAGES.stringError);
    // });
    // it("should throw an error if I provide an array", () => {
    //     expect(() => sayHello(["Alice", "Bob"])).toThrow(ERROR_MESSAGES.stringError);
    // });
    // it("should throw an error if I provide a boolean", () => {
    //     expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringError);
    // });
    // it("should throw an error if I provide a null", () => {
    //     expect(() => sayHello(null)).toThrow(ERROR_MESSAGES.stringError);
    // });
});
