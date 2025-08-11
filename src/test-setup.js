import { expect, afterEach, beforeAll, afterAll } from "vitest";
import { cleanup } from "@testing-library/react";
import * as matchers from "@testing-library/jest-dom/matchers";
import { server } from "./mocks/server";

// jest-dom matchers 추가
expect.extend(matchers);

// MSW 서버 시작
beforeAll(() => server.listen());

// 각 테스트 후 cleanup 및 MSW 리셋
afterEach(() => {
    cleanup();
    server.resetHandlers();
});

// 모든 테스트 후 MSW 서버 종료
afterAll(() => server.close());
