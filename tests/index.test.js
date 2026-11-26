import {sayHello} from "../src";
import {describe, expect, it} from "vitest";
import {ERROR_MESSAGES} from "../src/assets/error-messages";


describe("testing sayHello fn", () => {
    it("should return 'Hello Bob' when 'sayHello' is called",
        () => {
            const result = sayHello("Bob");
            expect(result).toBe("Hello BOB");
        });
    it("should throw an error if I provide a number", () => {
        expect(() => sayHello(12)).toThrow(ERROR_MESSAGES.stringError);
    });
    it("should throw an error if I provide an object", () => {
        expect(() => sayHello({name: "Bob", address: "94270"})).toThrow(ERROR_MESSAGES.stringError);
    });
    it("should throw an error if I provide an array", () => {
        expect(() => sayHello(["Alice", "Bob"])).toThrow(ERROR_MESSAGES.stringError);
    });
    it("should throw an error if I provide an boolean", () => {
        expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringError);
    });
});
