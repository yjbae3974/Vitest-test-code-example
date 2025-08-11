import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide } from "./calculator.js";

describe("테이블 기반 테스트 - 사칙연산", () => {
    it.each([
        [1, 2, 3],
        [0, 0, 0],
        [-5, 5, 0],
        [0.1, 0.2, 0.3],
    ])("add(%s, %s) = %s", (a, b, expected) => {
        if (Number.isInteger(expected)) {
            expect(add(a, b)).toBe(expected);
        } else {
            expect(add(a, b)).toBeCloseTo(expected);
        }
    });

    it.each([
        [5, 3, 2],
        [3, 5, -2],
        [0, 0, 0],
        [0.3, 0.1, 0.2],
    ])("subtract(%s, %s) = %s", (a, b, expected) => {
        if (Number.isInteger(expected)) {
            expect(subtract(a, b)).toBe(expected);
        } else {
            expect(subtract(a, b)).toBeCloseTo(expected);
        }
    });

    it.each([
        [5, 3, 15],
        [10, 0, 0],
        [-4, -3, 12],
        [0.1, 0.2, 0.02],
    ])("multiply(%s, %s) = %s", (a, b, expected) => {
        if (Number.isInteger(expected)) {
            expect(multiply(a, b)).toBe(expected);
        } else {
            expect(multiply(a, b)).toBeCloseTo(expected);
        }
    });

    it.each([
        [6, 2, 3],
        [10, 3, 3.3333333333],
        [-6, 2, -3],
        [0, 5, 0],
    ])("divide(%s, %s) = %s", (a, b, expected) => {
        if (Number.isInteger(expected)) {
            expect(divide(a, b)).toBe(expected);
        } else {
            expect(divide(a, b)).toBeCloseTo(expected, 3);
        }
    });

    it("divide(x, 0)은 에러", () => {
        expect(() => divide(5, 0)).toThrow("0으로 나눌 수 없습니다.");
    });
});
