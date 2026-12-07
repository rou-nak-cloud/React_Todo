import { useEffect, useState } from "react";
import TodoTaskAdd from "./components/TodoTaskAdd";
import TodoOutputList from "./components/TodoOutputList";
import DeleteModal from "./components/DeleteModal";
import EditModal from "./components/EditModal";
import ErrorModal from "./components/ErrorModal";

let timerId; // to prevent it from getting lost after react re-render..
const App = () => {
  const [todoArray, setTodoArray] = useState(() => {
    const existTodos = localStorage.getItem("TodoArray");
    return existTodos ? JSON.parse(existTodos) : [];
  });

  const [todoId, setTodoId] = useState(null);
  const [editModal, setEditModal] = useState(false);
  const [editTodoId, setEditTodoId] = useState(null);
  const [deleteModal, setDeleteModal] = useState(false);

  const [errorModal, setErrorModal] = useState(false);
  const [errorText, setErrorText] = useState("");

  function timer() {
    clearTimeout(timerId);
    timerId = setTimeout(() => {
      setErrorModal(false);
      setErrorText("");
    }, 2000);
  }

  function check(inputVal, todoArray) {
    if (inputVal === "" || !inputVal.trim()) {
      setErrorModal(true);
      setErrorText("Todo cant be empty..");
      timer();
      return false;
    }
    const matchFound = todoArray.some((todoTask) => {
      return todoTask.title.toLowerCase() === inputVal.toLowerCase().trim();
      // console.log("Same todo exists..");
      // return true; // some only stop when it is return true means it found that and exit
    });
    if (matchFound) {
      setErrorModal(true);
      setErrorText("Same edit todo exists..");
      timer();
      return false;
    }
    return true;
  }

  function editCheck(editVal, todoArray) {
    if (!editVal || !editVal.trim()) {
      setErrorModal(true);
      setErrorText("Todo cant be empty..");
      timer();
      return false;
    }
    const matchEditFound = todoArray.some((todoTask) => {
      return todoTask.title.toLowerCase() === editVal.toLowerCase().trim();
    });
    if (matchEditFound) {
      setErrorModal(true);
      setErrorText("Same edit todo exists..");
      timer();
      return false;
    }
    return true;
  }

  function handleAddTask(inputVal) {
    if (check(inputVal, todoArray)) {
      // in here we creating a brand new array using spread so react will trigger and update the UI,
      // As a rule, mutating the original array react wont trigger to re-render the UI.. as it is stored in reference and react will ignore that.
      setTodoArray([
        ...todoArray,
        { title: inputVal.trim(), completed: false },
      ]);
    }
  }
  function handleAddNewTask(editVal) {
    if (editCheck(editVal, todoArray)) {
      // console.log('checked')
      // const updatedTodo = todoArray.toSpliced(editTodoId, 1, {
      //   // not mutating the real todoArray with splice
      //   title: editVal.trim(),
      // });
      // console.log(editTodoId);

      const updatedTodo = todoArray.map((todo, id) =>
        id === editTodoId ? { ...todo, title: editVal.trim() } : todo,
      );
      setTodoArray(updatedTodo);
    }
    setEditModal(false);
    setEditTodoId(null);
  }

  function doneTodo(index) {
    // console.log(index);
    const updateDone = todoArray.map((todo, id) => {
      return id === index ? { ...todo, completed: !todo.completed } : todo;
    });
    setTodoArray(updateDone);
    // console.log(updateDone);
  }

  function delTodo(index) {
    // same logic also applied here, using splice will change the original array, so react wont trigger it, BUT still to do with splice have to make it a shallow copy version so react will trigger as it is not in same array..

    // Filter -> optimum way as it creates a new array
    // Keep every item EXCEPT the one matching this index
    // setTodoArray(todoArray.filter((_, id) => id !== index));

    // for delModal
    setDeleteModal(true);
    setTodoId(index);
  }

  function cancelDel() {
    setDeleteModal(false);
    setEditModal(false);
    setTodoId(null);
    setEditTodoId(null);
  }
  function confirmDel() {
    // setTodoArray(todoArray.filter((_, id) => id !== todoId)); // as i have todo index in that todoId using useState
    setTodoArray(todoArray.toSpliced(todoId, 1));
    setDeleteModal(false);
    setTodoId(null);
  }

  function editTodo(index) {
    setEditModal(true);
    setEditTodoId(index);
  }

  useEffect(() => {
    // useEffect loads after the dom paints not before that..
    localStorage.setItem("TodoArray", JSON.stringify(todoArray));
  }, [todoArray]); // any change in the todoArray re-render the the whole dom

  // console.log(todoArray);
  return (
    <>
      <div className="bgOverlay relative">
        <div className="color absolute z-0 inset-0 opacity-70">
          <img
            src="/public/images/todo.jpg"
            alt="Todo"
            className=" object-center h-full w-full"
          />
        </div>
        <div className="containerTodo flex items-center p-2 md:p-4 flex-col pt-4 md:pt-12 h-screen relative z-10">
          <div className="headerSection p-2 w-full sm:w-[62%] md:w-[55%] h-[25%] mb-3 shadow-2xl shadow-amber-800/10 rounded-bl-2xl rounded-br-2xl">
            <TodoTaskAdd addTask={handleAddTask} />
          </div>
          <div className="contentSection w-full h-[75%] max-sm:mt-4 overflow-y-scroll scrollbar-none">
            <TodoOutputList
              todo={todoArray}
              delTodo={delTodo}
              editTodo={editTodo}
              doneTodo={doneTodo}
            />
          </div>
        </div>
        {deleteModal && (
          <DeleteModal
            cancelDel={cancelDel}
            confirmDel={confirmDel}
            todoArray={todoArray}
            todoId={todoId}
          />
        )}
        {editModal && (
          <EditModal
            cancelDel={cancelDel}
            addTask={handleAddNewTask}
            todoArray={todoArray[editTodoId]}
          />
        )}
        {errorModal && <ErrorModal errorText={errorText} />}
      </div>
    </>
  );
};

export default App;
