function InputName() {
    const handleChange =(event) => {
        // console.dir(event);
        console.log(event.target.value);
    }

    return (
        <input 
            type="text"
            placeholder="Enter your full name"
            onChange={handleChange}
            onFocus={() => console.log("Input element have gained focus")}
            className="focus:border-3"
        />
    )
}

export default InputName;