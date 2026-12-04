import { useEffect, useState } from "react";

function Counter() {

    useEffect(() => {

        console.log("Counter component mounted");

        const timer = setInterval(() => {
            console.log("HELLO..!!");
        }, 1000);

        return () => {
            clearInterval(timer);
            console.log("Timer cleared");
        };

    }, []);

    return (
        <>
            <h1>Counter Component</h1>
        </>
    );
}

export default Counter;