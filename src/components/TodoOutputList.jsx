import { FileCheck, SquarePen, Trash } from "lucide-react";

const TodoOutputList = ({ todo, delTodo, editTodo, doneTodo }) => {
  function handleDelTodo(index) {
    delTodo(index);
  }
  function handleEditTodo(index) {
    editTodo(index);
  }
  function handleDoneTodo(index) {
    doneTodo(index);
  }
  return (
    <>
      {todo.map((task, index) => {
        return (
          <div
            key={index}
            className="tasksArray w-[95%] md:w-[46%] mx-auto bg-amber-600/20 hover:bg-amber-600/18 ease-in-out mt-4 rounded-xl"
          >
            <div className="tasks flex items-center justify-between p-2 md:p-3 w-full">
              <div
                className={`task text-2xl text-amber-800 font-regular md:font-medium w-full overflow-y-auto scrollbar-none px-2 mr-2 ${task.completed === true ? "line-through" : ""}`}
              >
                {task?.title}
              </div>

              <div className="buttonControls flex items-center gap-2 md:gap-3">
                <button
                  onClick={() => handleDoneTodo(index)}
                  className="px-3 py-2 md:px-4 md:py-2 bg-linear-to-l from-emerald-400/50 to-emerald-700/50 text-black rounded-xl cursor-pointer hover:bg-rose-500/20 duration-200 active:scale-[98%] ease-in-out"
                >
                  <FileCheck className="size-5" />
                </button>
                <button
                  onClick={() => handleEditTodo(index)}
                  className="px-3 py-2 md:px-4 md:py-2 bg-linear-to-l from-amber-600/50 to-amber-300/50 text-black rounded-xl cursor-pointer hover:bg-amber-500/20 duration-200 active:scale-95 ease-in-out"
                >
                  <SquarePen className="size-5" />
                </button>
                <button
                  onClick={() => handleDelTodo(index)}
                  className="px-3 py-2 md:px-4 md:py-2 bg-linear-to-l from-rose-600/50 to-rose-300/50 text-black rounded-xl cursor-pointer hover:bg-rose-500/20 duration-200 active:scale-[98%] ease-in-out"
                >
                  <Trash className="size-5" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default TodoOutputList;
