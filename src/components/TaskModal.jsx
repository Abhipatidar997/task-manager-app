import { useState } from "react";

function TaskModal({
  task,          // null => Add | object => Edit
  onClose,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
}) {
  const [title, setTitle] = useState(task ? task.title : "");
  const [description, setDescription] = useState(task ? task.description : "");
  const [priority, setPriority] = useState(task ? task.priority : "Low");
  const [dueDate, setDueDate] = useState(task ? task.dueDate : "");

  function handleSubmit(e) {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    // EDIT MODE
    if (task) {
      const updatedTask = {
        ...task,
        title,
        description,
        priority,
        dueDate,
      };
      onUpdateTask(updatedTask);
    }
    // ADD MODE
    else {
      const newTask = {
        id: Date.now(),
        title,
        description,
        priority,
        status: "To-Do",
        dueDate,
        createdAt: new Date().toISOString().split("T")[0],
      };
      onAddTask(newTask);
    }

    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white w-[90%] max-w-md rounded-lg p-5">
        
        <h3 className="text-lg font-semibold mb-4">
          {task ? "Edit Task" : "Add New Task"}
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          
          <input
            type="text"
            placeholder="Title"
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-1"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-1"
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <input
            type="date"
            className="w-full border px-3 py-2 rounded focus:outline-none focus:ring-1"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <div className="flex justify-end gap-2 pt-4">
            
            {task && (
              <button
                type="button"
                className="border border-red-500 text-red-500 px-4 py-1 rounded"
                onClick={() => {
                  if (window.confirm("Delete this task?")) {
                    onDeleteTask(task.id);
                  }
                }}
              >
                Delete
              </button>
            )}

            <button
              type="button"
              className="border px-4 py-1 rounded"
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="border px-4 py-1 rounded bg-gray-100"
            >
              {task ? "Update" : "Add"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}

export default TaskModal;
