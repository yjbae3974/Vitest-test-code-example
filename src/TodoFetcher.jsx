import { useState, useEffect } from "react";

function TodoFetcher() {
    const [todos, setTodos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/todos")
            .then((response) => {
                if (!response.ok) {
                    throw new Error("네트워크 응답이 올바르지 않습니다");
                }
                return response.json();
            })
            .then((json) => {
                // 앞의 5개 할 일만 가져오기
                const firstFiveTodos = json.slice(0, 5);
                setTodos(firstFiveTodos);
                setLoading(false);
            })
            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div>로딩 중...</div>;
    }

    if (error) {
        return <div>에러: {error}</div>;
    }

    if (!todos || todos.length === 0) {
        return <div>데이터가 없습니다</div>;
    }

    return (
        <div className="todo-fetcher">
            <h3>할 일 목록 (앞 5개)</h3>
            <div className="todos-list">
                {todos.map((todo) => (
                    <div key={todo.id} className="todo-item">
                        <h4>할 일 #{todo.id}</h4>
                        <p>
                            <strong>제목:</strong> {todo.title}
                        </p>
                        <p>
                            <strong>완료 여부:</strong>{" "}
                            {todo.completed ? "완료" : "미완료"}
                        </p>
                        <p>
                            <strong>사용자 ID:</strong> {todo.userId}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default TodoFetcher;
