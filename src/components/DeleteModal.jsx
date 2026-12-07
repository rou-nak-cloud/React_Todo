const DeleteModal = ({ cancelDel, confirmDel, todoArray, todoId }) => {
  //   console.log(todoId);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-lg overflow-hidden">
        <div className="space-y-2">
          <h2 className="text-xl font-semibold text-gray-900 ">
            Delete this Todo{" "}
            <p className="font-semibold text-2xl ml-1 underline text-amber-700 overflow-scroll scrollbar-none">
              {todoArray[todoId].title}?
            </p>
          </h2>
          <p className="text-md text-gray-500">
            Are you sure you want to delete your todo? This action is permanent
            and your todo{" "}
            <span className="text-lg text-red-400 underline overflow-scroll scrollbar-none">
              {todoArray[todoId].title}
            </span>{" "}
            will be lost.
          </p>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={() => cancelDel()}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={() => confirmDel()}
            className="rounded-lg bg-red-400 px-4 py-2 text-sm font-medium text-white hover:bg-red-500 duration-150 ease-in cursor-pointer"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};
export default DeleteModal;
