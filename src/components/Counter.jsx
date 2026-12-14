import { useState } from "react";
    
function Counter() {
    // Syntax
    // const [state, setState] = useState(initialState)
    const [count, setCount] = useState(0);

    function increaseCount() {
        // setCount(count + 1);
        setCount((previousCount) => previousCount + 1);
    }
    return (
        <div className="flex flex-col gap-3">
            <h2 className="font-bold text-4xl">Counter Component</h2>

            <p className="font-medium text-3xl">Count value: {count}</p>

            <button 
                onClick={increaseCount} 
                className="bg-amber-300 cursor-pointer self-start py-2.5 px-8 font-extrabold"
            >
                Increase Count
            </button>
        </div>
    )
}

export default Counter;