/* 
JSX stands for JavaScript XML. It is a syntax extension for JavaScript. It allows us write HTML inside of JavaScript.

XML stands extensible mark-up language.

camelCase = isAvailable
PaschalCase = IsAvailable

*/

function Intro() {
    const userName = "Emmanuel James";
    function sayName() {
        return `User name is ${userName}`;
    }

    return (
        <div>
            <h1 className="text-sky-700 text-7xl font-bold">Welcome to React, {userName}</h1>
            <p className="text-white bg-lime-700 font-medium text-xl">This is an introductory class into React and React components.</p>
            <p className="text-purple-600 text-5xl font-bold">
                {sayName()}
            </p>
        </div>
    )
}

export default Intro;