import AddTaskForm from "./AddTaskForm";
import TodoItem from "./TodoItem";

function App() {
  return (
    <main className="m-4 space-y-6">
      <AddTaskForm />

      <section className="space-y-3">
        <h1 className="text-xl font-bold">To do</h1>
        <ul className="space-y-2">
          <TodoItem name="Eat" isComplete />
          <TodoItem name="Sleep" isComplete={false} />
          <TodoItem name="Repeat" isComplete={false} />
        </ul>
      </section>
    </main>
  );
}

export default App;