import {describe, expect, it} from "vitest";
import {createUser} from "../src/user";

describe("user related functions", () => {
    it("should return a well formed user", () => {

        const newUser = createUser({
            name: "John",
            email: "john@example.com",
            avatar: "john.jpg"
        });

        expect(newUser).toEqual({
            name: "John",
            email: "john@example.com",
            avatar: "john.jpg"
        });
    });

    it("checking object formatting", () => {
        const newUser = createUser({
            name: "John",
            email: "john@example.com",
            avatar: "john.jpg"
        });
        expect(newUser).toMatchObject({
            name: "John"
        })
    })
})