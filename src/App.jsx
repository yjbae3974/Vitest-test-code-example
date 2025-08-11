import React from "react";
import { Calculator } from "./calculator";
import Counter from "./Counter";
import TodoFetcher from "./TodoFetcher";

function App() {
    const calc = new Calculator();
    const a = 100;
    const b = 200;
    const addResult = calc.add(a, b);
    const subResult = calc.subtract(a, b);
    return (
        <>
            <div className="App">
                <h1>Hello World</h1>
                <p>Welcome to React Calculator App!</p>
            </div>
            <div>
                <p>
                    {a} + {b} = {addResult}
                </p>
            </div>
            <div>
                <p>
                    {a} - {b} = {subResult}
                </p>
            </div>
            <Counter initialValue={5} />
            <TodoFetcher />
        </>
    );
}

export default App;
