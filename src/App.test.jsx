import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import App from "./App.jsx";

describe("App 컴포넌트", () => {
    it("Hello World를 렌더링해야 하고, h1 태그에 있어야 한다", () => {
        render(<App />);

        // h1 태그에 "Hello World" 텍스트가 있는지 확인
        const heading = screen.getByRole("heading", { level: 1 });
        expect(heading).toBeInTheDocument();
        expect(heading).toHaveTextContent("Hello World");
    });

    it("환영 메시지를 렌더링해야 한다", () => {
        render(<App />);

        // 환영 메시지가 있는지 확인
        const welcomeMessage = screen.getByText(
            "Welcome to React Calculator App!"
        );
        expect(welcomeMessage).toBeInTheDocument();
    });

    it("App 클래스를 가진 div를 렌더링해야 한다", () => {
        render(<App />);

        // App 클래스를 가진 div가 있는지 확인
        const appDiv = screen.getByText("Hello World").closest("div");
        expect(appDiv).toHaveClass("App");
    });

    it("정확한 구조로 렌더링되어야 한다", () => {
        const { container } = render(<App />);

        // h1과 p 태그가 각각 하나씩 있는지 확인
        const h1Elements = container.querySelectorAll("h1");
        const pElements = container.querySelectorAll("p");

        expect(h1Elements).toHaveLength(1);
        // Counter 컴포넌트가 추가되어 p 태그가 3개가 됨 (환영메시지, 덧셈결과, 뺄셈결과)
        expect(pElements).toHaveLength(3);
    });

    it("덧셈 결과를 렌더링해야 한다", () => {
        render(<App />);

        // 덧셈 결과가 있는지 확인
        const addResult = screen.getByText("100 + 200 = 300");
        expect(addResult).toBeInTheDocument();
    });

    it("Counter 컴포넌트가 렌더링되어야 한다", () => {
        render(<App />);

        // Counter 컴포넌트의 제목이 있는지 확인
        const counterTitle = screen.getByText("카운터: 5");
        expect(counterTitle).toBeInTheDocument();
    });
});
