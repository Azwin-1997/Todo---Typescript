type Input = {
    inputValue:string;
    setInputValue:React.Dispatch<React.SetStateAction<string>>;
}

function Input({ inputValue, setInputValue}:Input) {
    return (
        <input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            type="text"
            className="px-4 py-2 rounded-md border border-gray-600 w-64 bg-gray-900 text-white outline-none focus:border-blue-500"
            placeholder="Enter Your Todo"
        />
    )
}

export default Input