import { StickyNotePlus } from "lucide-react";
import { useState } from "react";

const TodoTaskAdd = ({ addTask }) => {
  const [inputVal, setInputVal] = useState("");

  function handleEnter(e) {
    if (e.key === "Enter") {
      addTask(inputVal);
      setInputVal("");
    }
  }
  function handleAddTask() {
    addTask(inputVal); // sending as a parameter not props as Props is one way move from parent to child..
    setInputVal("");
  }
  return (
    <>
      <div className="flex flex-col items-center">
        <div className="titleText">
          <h2 className="text-5xl font-bold text-amber-500/30 tracking-wide text-shadow-md text-shadow-amber-700">
            ToDo
          </h2>
        </div>
        <div className="tasks flex max-sm:flex-col items-center justify-center gap-5 max-sm:mt-2 mt-10 w-full">
          <input 
            type="text"
            placeholder="What needs to be done?"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleEnter}
            className="text-amber-700 w-[80%] border border-amber-600 outline-none focus:ring-1 duration-150 ease-in focus:shadow-2xl focus:shadow-amber-800/20 p-2.5 rounded-lg text-xl"
          />
          <button
            onClick={handleAddTask}
            className="w-[50%] md:w-[20%] flex justify-center bg-linear-to-br from-amber-200 to-amber-700/80 border-2 border-amber-600 text-amber-800 px-4 py-2.5 rounded-lg hover:bg-amber-900 hover:shadow-amber-300 duration-300 ease-in-out active:scale-95 cursor-pointer"
          >
            <StickyNotePlus />
          </button>
        </div>
      </div>
    </>
  );
};

export default TodoTaskAdd;
