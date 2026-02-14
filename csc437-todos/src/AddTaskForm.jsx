import { useState } from "react";

function AddTaskForm({ onNewTask }) {
  const [taskName, setTaskName] = useState("");

  function handleButtonClicked() {
    const trimmedName = taskName.trim();
    if (!trimmedName) {
      return;
    }
    onNewTask(trimmedName);
    setTaskName("");
  }

  return (
    <div className="flex items-center gap-2">
      <input
        className="w-64 rounded border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400"
        placeholder="New task name"
        aria-label="New task name"
        value={taskName}
        onChange={(event) => setTaskName(event.target.value)}
      />
      <button
        type="button"
        className="rounded bg-sky-500 px-4 py-2 text-white hover:bg-sky-600 active:bg-sky-700"
        onClick={handleButtonClicked}
      >
        Add task
      </button>
    </div>
  );
}

export default AddTaskForm;
