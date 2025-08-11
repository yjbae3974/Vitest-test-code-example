import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import TodoFetcher from "./TodoFetcher";
import { server } from "./mocks/server";
import { http, HttpResponse } from "msw";

describe("TodoFetcher 컴포넌트", () => {
    it("초기 로딩 상태를 표시해야 한다", () => {
        render(<TodoFetcher />);

        expect(screen.getByText("로딩 중...")).toBeInTheDocument();
    });

    it("API 호출 후 할 일 목록을 표시해야 한다", async () => {
        render(<TodoFetcher />);

        // waitFor를 사용하여 비동기 데이터 로딩 완료 대기
        await waitFor(() => { //~~를 위해 기다려라
            expect(screen.getByText("할 일 목록 (앞 5개)")).toBeInTheDocument();
        });

        // 5개의 할 일이 모두 표시되는지 확인
        await waitFor(() => {
            expect(screen.getByText("할 일 #1")).toBeInTheDocument();
            expect(screen.getByText("할 일 #2")).toBeInTheDocument();
            expect(screen.getByText("할 일 #3")).toBeInTheDocument();
            expect(screen.getByText("할 일 #4")).toBeInTheDocument();
            expect(screen.getByText("할 일 #5")).toBeInTheDocument();
        });
    });

    it("첫 번째 할 일의 상세 정보를 올바르게 표시해야 한다", async () => {
        render(<TodoFetcher />);

        await waitFor(() => {
            expect(screen.getByText("delectus aut autem")).toBeInTheDocument();
        });

        // 첫 번째 할 일 항목 내에서만 "미완료"와 "사용자 ID: 1" 확인
        const firstTodoItem = screen
            .getByText("할 일 #1")
            .closest(".todo-item");
        expect(firstTodoItem).toHaveTextContent("미완료");
        expect(firstTodoItem).toHaveTextContent("사용자 ID: 1");
    });

    it("완료된 할 일을 올바르게 표시해야 한다", async () => {
        render(<TodoFetcher />);

        await waitFor(() => {
            expect(screen.getByText("et porro tempora")).toBeInTheDocument();
        });

        // 4번째 할 일 항목 내에서만 "완료" 확인
        const completedTodoItem = screen
            .getByText("할 일 #4")
            .closest(".todo-item");
        expect(completedTodoItem).toHaveTextContent("완료");
    });

    it("모든 할 일의 제목이 표시되어야 한다", async () => {
        render(<TodoFetcher />);

        const expectedTitles = [
            "delectus aut autem",
            "quis ut nam facilis et officia qui",
            "fugiat veniam minus",
            "et porro tempora",
            "laboriosam mollitia et enim quasi adipisci quia provident illum",
        ];

        await waitFor(() => {
            expectedTitles.forEach((title) => {
                expect(screen.getByText(title)).toBeInTheDocument();
            });
        });
    });

    it("로딩 상태가 사라지고 데이터가 표시되어야 한다", async () => {
        render(<TodoFetcher />);

        // 초기에는 로딩 상태
        expect(screen.getByText("로딩 중...")).toBeInTheDocument();

        // 로딩 완료 후 로딩 상태가 사라지고 데이터 표시
        await waitFor(() => {
            expect(screen.queryByText("로딩 중...")).not.toBeInTheDocument();
        });

        await waitFor(() => {
            expect(screen.getByText("할 일 목록 (앞 5개)")).toBeInTheDocument();
        });
    });

    it("할 일 항목들이 올바른 구조로 렌더링되어야 한다", async () => {
        render(<TodoFetcher />);

        await waitFor(() => {
            // 각 할 일 항목이 올바른 구조를 가지고 있는지 확인
            const todoItems = screen.getAllByText(/할 일 #\d+/);
            expect(todoItems).toHaveLength(5);

            // 각 할 일 항목에 필요한 정보가 있는지 확인
            todoItems.forEach((item) => {
                const todoContainer = item.closest(".todo-item");
                expect(todoContainer).toBeInTheDocument();

                // 제목, 완료 여부, 사용자 ID가 모두 있는지 확인
                expect(todoContainer.querySelector("p")).toBeInTheDocument();
            });
        });
    });

    it("에러 발생 시 에러 메시지를 표시해야 한다", async () => {
        // MSW를 사용하여 에러 응답 모킹
        server.use(
            http.get("https://jsonplaceholder.typicode.com/todos", () => {
                return HttpResponse.error();
            })
        );

        render(<TodoFetcher />);

        await waitFor(() => {
            expect(screen.getByText(/에러:/)).toBeInTheDocument();
        });
    });
});
