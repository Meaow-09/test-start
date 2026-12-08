import {describe, expect, it} from "vitest";
import {createUser} from "../src/user";

describe("user related functions", () => {
    const newUser = createUser({
        name: "John",
        email: "john@example.com",
        address: {
            city: "Paris",
            country: "France"
        },
        skills: ["programming", "cooking"],
        avatar: "john.jpg"
    });

    // toBe, toEqual, toThrow,
    // toMatchObject, toBeNull, toHaveProperty,
    // toHaveLength, toContain
    it("toBe test", () => {
        expect(newUser).toBe(newUser);
    });

    it("toEqual test should return a well formed user", () => {
        expect(newUser).toEqual({
            id: 1,
            name: "John",
            email: "john@example.com",
            address: {
                city: "Paris",
                country: "France"
            },
            skills: ["programming", "cooking"],
            avatar: "john.jpg"
        });
    });

    it("toThrow test", () => {
        expect(() => {
            expect(newUser).toBe("John");
        }).toThrow(/Object.is equality/i);
    });

    it("toMatchObject test checking object formatting", () => {
        expect(newUser).toMatchObject({
            address: {
                city: "Paris",
                country: "France"
            }
        });
    });

    it("toBeNull test", () => {
        const newMe = createUser({
            name: "Me",
            email: "no@example.com"
        });
        expect(newMe.avatar).toBeNull();
    });

    it("toHaveLength test", () => {
        expect(newUser.skills).toHaveLength(2);
    })
    it("toHaveProperty test", () => {
        expect(newUser).toHaveProperty("address.city", "Paris");
    });

    it("toContains test", () => {
        expect(newUser.skills).toContain("cooking");
    });
})