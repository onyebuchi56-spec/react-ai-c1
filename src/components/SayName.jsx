function SayName() {
    const userName = "John Doe";
    function revealName() {
        console.log(`User name is ${userName}`);
    }
    return (
        <div>
            <button onClick={revealName}>Reveal Name</button>
        </div>
    )
}

export default SayName;