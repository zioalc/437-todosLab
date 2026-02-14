import { useState } from "react";
import { nanoid } from "nanoid";
import AddTaskForm from "./AddTaskForm";
import Modal from "./Modal";
import TodoItem from "./TodoItem";

const INITIAL_TASK_LIST = [
  { id: "todo-0", name: "Eat", isComplete: true },
  { id: "todo-1", name: "Sleep", isComplete: false },
  { id: "todo-2", name: "Repeat", isComplete: false },
];

function App() {
  const [taskList, setTaskList] = useState(INITIAL_TASK_LIST);
  const [isModalOpen, setIsModalOpen] = useState(false);

  function addTask(name) {
    const newTask = { id: nanoid(), name, isComplete: false };
    setTaskList([...taskList, newTask]);
    setIsModalOpen(false);
  }

  function toggleTaskCompleted(id) {
    const updatedTasks = taskList.map((task) => {
      if (id === task.id) {
        return { ...task, isComplete: !task.isComplete };
      }
      return task;
    });
    setTaskList(updatedTasks);
  }

  function deleteTask(id) {
    const updatedTasks = taskList.filter((task) => task.id !== id);
    setTaskList(updatedTasks);
  }

  return (
    <main className="m-4 space-y-6">
      <div>
        <button
          type="button"
          className="rounded bg-sky-500 px-4 py-2 text-white hover:bg-sky-600 active:bg-sky-700"
          onClick={() => setIsModalOpen(true)}
        >
          Add Task
        </button>
      </div>

      <Modal
        headerLabel="Add task"
        isOpen={isModalOpen}
        onCloseRequested={() => setIsModalOpen(false)}
      >
        <AddTaskForm onNewTask={addTask} />
      </Modal>

      <section className="space-y-3">
        <h1 className="text-xl font-bold">To do</h1>
        <ul className="space-y-2">
          {taskList.map((task) => (
            <TodoItem
              key={task.id}
              id={task.id}
              name={task.name}
              isComplete={task.isComplete}
              onToggleCompleted={toggleTaskCompleted}
              onDelete={deleteTask}
            />
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;