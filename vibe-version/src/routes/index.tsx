import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Task Manager" },
      { name: "description", content: "A simple task manager app" },
      { property: "og:title", content: "Task Manager" },
      { property: "og:description", content: "A simple task manager app" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

type Filter = "all" | "active" | "completed";

function Index() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  const addTask = () => {
    const title = input.trim();
    if (!title) return;
    setTasks((prev) => [...prev, { id: Date.now(), title, completed: false }]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const remainingCount = tasks.filter((task) => !task.completed).length;

  return (
    <div className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto w-full max-w-md rounded-xl border border-border bg-card p-6 shadow-sm">
        <h1 className="text-center text-2xl font-semibold tracking-tight text-card-foreground">
          Task Manager
        </h1>

        <div className="mt-6 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Enter a task..."
            className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button
            onClick={addTask}
            className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Add
          </button>
        </div>

        <div className="mt-4 flex justify-center gap-2">
          {(["all", "active", "completed"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-md px-3 py-1 text-sm font-medium transition-colors ${
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <ul className="mt-6 space-y-2">
          {filteredTasks.length === 0 ? (
            <li className="py-6 text-center text-sm text-muted-foreground">
              No tasks to display
            </li>
          ) : (
            filteredTasks.map((task) => (
              <li
                key={task.id}
                onClick={() => toggleTask(task.id)}
                className={`cursor-pointer rounded-md border border-border bg-background px-4 py-3 text-sm transition-colors hover:bg-accent ${
                  task.completed
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                }`}
              >
                {task.title}
              </li>
            ))
          )}
        </ul>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          {remainingCount} {remainingCount === 1 ? "task" : "tasks"} remaining
        </p>
      </div>
    </div>
  );
}
