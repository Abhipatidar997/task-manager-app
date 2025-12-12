import { useState } from "react";

function TaskModal({
  task,          // null => Add | object => Edit
  onClose,
  onAddTask,
  onUpdateTask,
  onDeleteTask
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
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3 style={titleStyle}>
          {task ? "Edit Task" : "Add New Task"}
        </h3>

        <form onSubmit={handleSubmit} style={formStyle}>
          <input
            type="text"
            placeholder="Title"
            style={inputStyle}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            placeholder="Description"
            style={inputStyle}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            style={inputStyle}
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <input
            type="date"
            style={inputStyle}
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

          <div style={buttonRowStyle}>
            {task && (
              <button
                type="button"
                style={deleteBtnStyle}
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
              style={btnStyle}
              onClick={onClose}
            >
              Cancel
            </button>

            <button
              type="submit"
              style={submitBtnStyle}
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


const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

const modalStyle = {
  backgroundColor: "white",
  padding: "20px",
  borderRadius: "8px",
  width: "90%",
  maxWidth: "500px",
};

const titleStyle = {
  fontSize: "18px",
  fontWeight: "600",
  marginBottom: "16px",
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const inputStyle = {
  width: "100%",
  border: "1px solid #ccc",
  padding: "8px",
  borderRadius: "4px",
};

const buttonRowStyle = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "8px",
  paddingTop: "12px",
};

const btnStyle = {
  border: "1px solid #ccc",
  padding: "6px 16px",
  borderRadius: "4px",
  cursor: "pointer",
};

const submitBtnStyle = {
  ...btnStyle,
  backgroundColor: "#f3f4f6",
};

const deleteBtnStyle = {
  ...btnStyle,
  color: "red",
  borderColor: "red",
};
