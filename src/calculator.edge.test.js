import { describe, it, expect } from "vitest";
import { add, subtract, multiply, divide } from "./calculator.js";

describe("엣지/성질 테스트 - 사칙연산", () => {
    it("Infinity/NaN 처리", () => {
        expect(add(Infinity, 1)).toBe(Infinity);
        expect(multiply(Infinity, 0)).toBeNaN();
        expect(add(NaN, 5)).toBeNaN();
        expect(multiply(NaN, 2)).toBeNaN();
    });

    it("결합 법칙 일부 사례(정수)", () => {
        const a = 5,
            b = 7,
            c = -3;
        expect(add(add(a, b), c)).toBe(add(a, add(b, c)));
        expect(multiply(multiply(a, b), c)).toBe(multiply(a, multiply(b, c)));
    });

    it("교환 법칙(덧셈/곱셈)", () => {
        const samples = [-10, -0, 0, 0.1, 2.5, 100];
        for (const x of samples) {
            for (const y of samples) {
                expect(add(x, y)).toBe(add(y, x));
                expect(multiply(x, y)).toBe(multiply(y, x));
            }
        }
    });

    it("분배 법칙(정수 케이스)", () => {
        const tuples = [
            [2, 3, 4],
            [-2, 3, 4],
            [5, -1, 2],
        ];
        for (const [a, b, c] of tuples) {
            expect(multiply(a, add(b, c))).toBe(
                add(multiply(a, b), multiply(a, c))
            );
        }
    });

    it("경계값: 안전 정수 부근", () => {
        const max = Number.MAX_SAFE_INTEGER;
        expect(add(max, 1)).toBe(max + 1);
        expect(subtract(max, 1)).toBe(max - 1);
        const min = Number.MIN_SAFE_INTEGER;
        expect(add(min, 1)).toBe(min + 1);
        expect(subtract(min, 1)).toBe(min - 1);
    });

    it("0 나눗셈 특성", () => {
        expect(divide(0, 5)).toBe(0);
        expect(() => divide(5, 0)).toThrow("0으로 나눌 수 없습니다.");
    });
});
