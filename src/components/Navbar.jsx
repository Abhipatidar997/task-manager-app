function Navbar({ onAddClick }) {
  return (
    <div className="flex justify-between items-center px-6 py-1 border-b bg-pink-200">
      <h2 className="text-xl font-semibold">Task Manager</h2>

      <button
        onClick={onAddClick}
        className="flex justify-between items-center px-4 py-2 border-b bg-white hover:bg-blue-100"
      >
        Add Task
      </button>
    </div>
  );
}

export default Navbar;
