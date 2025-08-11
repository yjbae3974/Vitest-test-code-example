import {
    Calculator,
    calculator,
    add,
    subtract,
    multiply,
    divide,
} from "./calculator.js";

// Calculator 클래스 인스턴스 생성
const calc = new Calculator();

console.log("=== 4칙연산 계산기 예제 ===\n");

// 1. 기본 4칙연산
console.log("1. 기본 4칙연산:");
console.log(`덧셈: 15 + 7 = ${calc.add(15, 7)}`);
console.log(`뺄셈: 15 - 7 = ${calc.subtract(15, 7)}`);
console.log(`곱셈: 15 × 7 = ${calc.multiply(15, 7)}`);
console.log(`나눗셈: 15 ÷ 7 = ${calc.divide(15, 7).toFixed(3)}`);

// 2. 음수/소수/0 연산
console.log("\n2. 음수/소수/0 연산:");
console.log(`음수 덧셈: -5 + 3 = ${calc.add(-5, 3)}`);
console.log(`소수 곱셈: 0.1 × 0.2 = ${calc.multiply(0.1, 0.2)}`);
console.log(`0 나눗셈: 0 ÷ 5 = ${calc.divide(0, 5)}`);

// 3. 기본 계산기 인스턴스 사용
console.log("\n3. 기본 계산기 인스턴스 사용:");
console.log(`덧셈: 20 + 30 = ${calculator.add(20, 30)}`);
console.log(`뺄셈: 50 - 20 = ${calculator.subtract(50, 20)}`);

// 4. 개별 함수 사용
console.log("\n4. 개별 함수 사용:");
console.log(`add(100, 200) = ${add(100, 200)}`);
console.log(`subtract(100, 200) = ${subtract(100, 200)}`);
console.log(`multiply(10, 25) = ${multiply(10, 25)}`);
console.log(`divide(100, 4) = ${divide(100, 4)}`);

// 5. 에러 처리 예제
console.log("\n5. 에러 처리 예제:");
try {
    console.log("0으로 나누기 시도...");
    calc.divide(10, 0);
} catch (error) {
    console.log(`에러 발생: ${error.message}`);
}

try {
    console.log("문자열로 계산 시도...");
    calc.add("10", 5);
} catch (error) {
    console.log(`에러 발생: ${error.message}`);
}

console.log("\n=== 계산 완료 ===");
