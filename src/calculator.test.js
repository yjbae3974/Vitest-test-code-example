import { describe, it, expect, beforeEach } from "vitest";
import {
    Calculator,
    calculator,
    add,
    subtract,
    multiply,
    divide,
} from "./calculator.js";

describe("Calculator 클래스", () => {
    let calc;

    beforeEach(() => {
        calc = new Calculator();
    });

    describe("덧셈 (add)", () => {
        it("두 양수를 더해야 한다", () => {
            expect(calc.add(5, 3)).toBe(8);
            expect(calc.add(10, 20)).toBe(30);
        });

        it("음수/0/소수 테스트", () => {
            expect(calc.add(-5, 3)).toBe(-2);
            expect(calc.add(0, 5)).toBe(5);
            expect(calc.add(0.1, 0.2)).toBeCloseTo(0.3);
        });

        it("숫자가 아닌 매개변수는 에러", () => {
            expect(() => calc.add("5", 3)).toThrow(
                "매개변수는 숫자여야 합니다."
            );
            expect(() => calc.add(5, undefined)).toThrow(
                "매개변수는 숫자여야 합니다."
            );
        });
    });

    describe("뺄셈 (subtract)", () => {
        it("두 양수를 빼야 한다", () => {
            expect(calc.subtract(5, 3)).toBe(2);
            expect(calc.subtract(10, 20)).toBe(-10);
        });

        it("음수/0/소수 테스트", () => {
            expect(calc.subtract(-5, 3)).toBe(-8);
            expect(calc.subtract(5, 0)).toBe(5);
            expect(calc.subtract(0.3, 0.1)).toBeCloseTo(0.2);
        });

        it("숫자가 아닌 매개변수는 에러", () => {
            expect(() => calc.subtract("5", 3)).toThrow(
                "매개변수는 숫자여야 합니다."
            );
            expect(() => calc.subtract(5, null)).toThrow(
                "매개변수는 숫자여야 합니다."
            );
        });
    });

    describe("곱셈 (multiply)", () => {
        it("두 양수를 곱해야 한다", () => {
            expect(calc.multiply(5, 3)).toBe(15);
            expect(calc.multiply(10, 20)).toBe(200);
        });

        it("음수/0/소수 테스트", () => {
            expect(calc.multiply(-5, 3)).toBe(-15);
            expect(calc.multiply(0, 5)).toBe(0);
            expect(calc.multiply(0.1, 0.2)).toBeCloseTo(0.02);
        });

        it("숫자가 아닌 매개변수는 에러", () => {
            expect(() => calc.multiply("5", 3)).toThrow(
                "매개변수는 숫자여야 합니다."
            );
            expect(() => calc.multiply(5, {})).toThrow(
                "매개변수는 숫자여야 합니다."
            );
        });
    });

    describe("나눗셈 (divide)", () => {
        it("두 양수를 나누어야 한다", () => {
            expect(calc.divide(6, 2)).toBe(3);
            expect(calc.divide(10, 3)).toBeCloseTo(3.333, 3);
        });

        it("음수/0/소수 테스트", () => {
            expect(calc.divide(-6, 2)).toBe(-3);
            expect(calc.divide(0, 5)).toBe(0);
            expect(calc.divide(3.14, 2)).toBeCloseTo(1.57);
        });

        it("0으로 나누면 에러", () => {
            expect(() => calc.divide(5, 0)).toThrow("0으로 나눌 수 없습니다.");
        });

        it("숫자가 아닌 매개변수는 에러", () => {
            expect(() => calc.divide("6", 2)).toThrow(
                "매개변수는 숫자여야 합니다."
            );
            expect(() => calc.divide(6, "2")).toThrow(
                "매개변수는 숫자여야 합니다."
            );
        });
    });
});

describe("기본 계산기 인스턴스 (calculator)", () => {
    it("기본 계산기 인스턴스가 제대로 작동해야 한다", () => {
        expect(calculator.add(5, 3)).toBe(8);
        expect(calculator.subtract(5, 3)).toBe(2);
        expect(calculator.multiply(5, 3)).toBe(15);
        expect(calculator.divide(6, 2)).toBe(3);
    });
});

describe("개별 함수들", () => {
    it("add", () => {
        expect(add(5, 3)).toBe(8);
        expect(add(-5, 3)).toBe(-2);
    });
    it("subtract", () => {
        expect(subtract(5, 3)).toBe(2);
        expect(subtract(-5, 3)).toBe(-8);
    });
    it("multiply", () => {
        expect(multiply(5, 3)).toBe(15);
        expect(multiply(-5, 3)).toBe(-15);
    });
    it("divide", () => {
        expect(divide(6, 2)).toBe(3);
        expect(divide(-6, 2)).toBe(-3);
        expect(() => divide(5, 0)).toThrow("0으로 나눌 수 없습니다.");
    });
});
