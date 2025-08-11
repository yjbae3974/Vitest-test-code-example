/**
 * 4칙연산 계산기 클래스
 * ESM 방식으로 구현
 */
export class Calculator {
    /**
     * 두 숫자의 덧셈
     * @param {number} a - 첫 번째 숫자
     * @param {number} b - 두 번째 숫자
     * @returns {number} 덧셈 결과
     */
    add(a, b) {
        if (typeof a !== "number" || typeof b !== "number") {
            throw new Error("매개변수는 숫자여야 합니다.");
        }
        return a + b;
    }

    /**
     * 두 숫자의 뺄셈
     * @param {number} a - 첫 번째 숫자
     * @param {number} b - 두 번째 숫자
     * @returns {number} 뺄셈 결과
     */
    subtract(a, b) {
        if (typeof a !== "number" || typeof b !== "number") {
            throw new Error("매개변수는 숫자여야 합니다.");
        }
        return a - b;
    }

    /**
     * 두 숫자의 곱셈
     * @param {number} a - 첫 번째 숫자
     * @param {number} b - 두 번째 숫자
     * @returns {number} 곱셈 결과
     */
    multiply(a, b) {
        if (typeof a !== "number" || typeof b !== "number") {
            throw new Error("매개변수는 숫자여야 합니다.");
        }
        return a * b;
    }

    /**
     * 두 숫자의 나눗셈
     * @param {number} a - 첫 번째 숫자 (피제수)
     * @param {number} b - 두 번째 숫자 (제수)
     * @returns {number} 나눗셈 결과
     * @throws {Error} 0으로 나누기 시도 시 에러
     */
    divide(a, b) {
        if (typeof a !== "number" || typeof b !== "number") {
            throw new Error("매개변수는 숫자여야 합니다.");
        }
        if (b === 0) {
            throw new Error("0으로 나눌 수 없습니다.");
        }
        return a / b;
    }
}

// 기본 계산기 인스턴스 내보내기
export const calculator = new Calculator();

// 개별 함수들도 내보내기 (사칙연산만)
export const add = (a, b) => calculator.add(a, b);
export const subtract = (a, b) => calculator.subtract(a, b);
export const multiply = (a, b) => calculator.multiply(a, b);
export const divide = (a, b) => calculator.divide(a, b);
