import { useState } from "react";
import Input from "./component/Input";

function App() {
  const [items, setItems] = useState<string[]>([]);
  const [inputValue, setInputValue] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    setItems((prevItems) => [...prevItems, inputValue]);
    setInputValue("");
  };

  // DELETE FUNCTION
  const handleDelete = (index: number) => {
    setItems((prevItems) => prevItems.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-black min-h-screen text-white flex flex-col items-center justify-center gap-6">
      <h1 className="text-4xl font-bold">Todo List</h1>
      <h2 className="text-2xl">React + Typescript</h2>

      <form onSubmit={handleSubmit} className="flex flex-col items-center">
        <Input inputValue={inputValue} setInputValue={setInputValue} />

        <button
          className="mt-2 px-6 py-2 bg-green-600 hover:bg-green-700 rounded-md font-medium"
        >
          Add
        </button>
      </form>

      {/* TODO LIST */}
      <ul className="w-64 mt-4 space-y-3">
        {items.map((todo, index) => (
          <li
            key={index}
            className="flex items-center justify-between bg-gray-800 px-4 py-2 rounded-md"
          >
            <span>{todo}</span>

            <button
              onClick={() => handleDelete(index)}
              className="text-red-500 hover:text-red-700 font-bold"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
