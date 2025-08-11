import { useState } from "react";

function Counter({ initialValue = 0 }) {
    const [count, setCount] = useState(initialValue);

    const increment = () => {
        setCount((prev) => prev + 1);
    };

    const decrement = () => {
        setCount((prev) => prev - 1);
    };

    const reset = () => {
        setCount(initialValue);
    };

    return (
        <div className="counter">
            <h2>카운터: {count}</h2>
            <div className="counter-controls">
                <button onClick={decrement}>-</button>
                <button onClick={reset}>리셋</button>
                <button onClick={increment}>+</button>
            </div>
        </div>
    );
}

export default Counter;
