import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import Counter from "./Counter";

describe("Counter 컴포넌트", () => {
    it("초기값이 올바르게 표시되어야 한다", () => {
        render(<Counter initialValue={10} />);
        expect(screen.getByText("카운터: 10")).toBeInTheDocument();
    });

    it("기본값 0으로 렌더링되어야 한다", () => {
        render(<Counter />);
        expect(screen.getByText("카운터: 0")).toBeInTheDocument();
    });

    it("증가 버튼이 올바르게 작동해야 한다", () => {
        render(<Counter initialValue={5} />);

        const incrementButton = screen.getByText("+");
        fireEvent.click(incrementButton);

        expect(screen.getByText("카운터: 6")).toBeInTheDocument();
    });

    it("감소 버튼이 올바르게 작동해야 한다", () => {
        render(<Counter initialValue={5} />);

        const decrementButton = screen.getByText("-");
        fireEvent.click(decrementButton);

        expect(screen.getByText("카운터: 4")).toBeInTheDocument();
    });

    it("리셋 버튼이 올바르게 작동해야 한다", () => {
        render(<Counter initialValue={5} />);

        // 먼저 증가
        const incrementButton = screen.getByText("+");
        fireEvent.click(incrementButton);
        expect(screen.getByText("카운터: 6")).toBeInTheDocument();

        // 리셋
        const resetButton = screen.getByText("리셋");
        fireEvent.click(resetButton);

        expect(screen.getByText("카운터: 5")).toBeInTheDocument();
    });

    it("여러 번 증가/감소가 올바르게 작동해야 한다", () => {
        render(<Counter initialValue={0} />);

        const incrementButton = screen.getByText("+");
        const decrementButton = screen.getByText("-");

        // 3번 증가
        fireEvent.click(incrementButton);
        fireEvent.click(incrementButton);
        fireEvent.click(incrementButton);
        expect(screen.getByText("카운터: 3")).toBeInTheDocument();

        // 2번 감소
        fireEvent.click(decrementButton);
        fireEvent.click(decrementButton);
        expect(screen.getByText("카운터: 1")).toBeInTheDocument();
    });

    it("음수 값도 올바르게 처리되어야 한다", () => {
        render(<Counter initialValue={0} />);

        const decrementButton = screen.getByText("-");
        fireEvent.click(decrementButton);

        expect(screen.getByText("카운터: -1")).toBeInTheDocument();
    });

    it("모든 버튼이 렌더링되어야 한다", () => {
        render(<Counter />);

        expect(screen.getByText("-")).toBeInTheDocument();
        expect(screen.getByText("리셋")).toBeInTheDocument();
        expect(screen.getByText("+")).toBeInTheDocument();
    });
});
