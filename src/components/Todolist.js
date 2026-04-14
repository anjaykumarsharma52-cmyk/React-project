import React, { useState, useEffect } from "react";
import { Plus, CheckCircle, Circle, Trash2 } from "lucide-react";

export default function TodoList() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [input, setInput] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), text: input, completed: false },
    ]);
    setInput("");
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="flex items-center justify-center bg-white p-4 min-h-[400px]">

      {/* Main Card */}
      <div className="w-full max-w-md bg-gray-100 border rounded-2xl shadow-lg p-4 text-black">

        {/* Title */}
        <h2 className="text-xl font-bold text-center mb-2">📝 Todo List</h2>

        {/* Progress */}
        <p className="text-center text-gray-600 mb-4 text-sm">
          {completedCount} / {tasks.length} Completed
        </p>

        {/* Input Form */}
        <form onSubmit={addTask} className="flex gap-2 mb-4">

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a task..."
            className="flex-1 p-2 rounded-lg border outline-none focus:ring-2 focus:ring-blue-300"
          />

          <button
            type="submit"
            className="bg-black text-white px-3 rounded-lg flex items-center justify-center hover:bg-gray-800 transition"
          >
            <Plus size={16} />
          </button>
        </form>

        {/* Task List */}
        <div className="space-y-2 max-h-[250px] overflow-y-auto">

          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center justify-between bg-white hover:bg-gray-200 transition p-2 rounded-lg"
            >

              {/* Left */}
              <div
                onClick={() => toggleTask(task.id)}
                className="flex items-center gap-2 cursor-pointer"
              >
                {task.completed ? (
                  <CheckCircle className="text-green-500" size={18} />
                ) : (
                  <Circle size={18} />
                )}

                <span
                  className={`text-sm ${
                    task.completed
                      ? "line-through text-gray-400"
                      : "text-black"
                  }`}
                >
                  {task.text}
                </span>
              </div>

              {/* Delete */}
              <button
                onClick={() => deleteTask(task.id)}
                className="hover:text-red-500 transition"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}

          {/* Empty State */}
          {tasks.length === 0 && (
            <p className="text-center text-gray-500 mt-4 text-sm">
              No tasks yet 🚀 Add your first task
            </p>
          )}
        </div>
      </div>
    </div>
  );
}