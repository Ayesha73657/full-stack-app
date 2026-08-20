import { useEffect, useState } from "react";

import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";

import {
  createTask,
  deleteTask,
  getTasks,
  toggleTask,
} from "../services/api";

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const params = {};

      if (search.trim()) {
        params.search = search.trim();
      }

      if (filter === "completed") {
        params.completed = true;
      }

      if (filter === "pending") {
        params.completed = false;
      }

      const data = await getTasks(params);

      setTasks(data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Failed to load tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      loadTasks();
    }, 300);

    return () => clearTimeout(timer);
  }, [search, filter]);

  const handleTaskCreated = async (task) => {
    await createTask(task);
    await loadTasks();
  };

  const handleToggle = async (id) => {
    try {
      await toggleTask(id);
      await loadTasks();
    } catch (err) {
      setError("Failed to update task.");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteTask(id);
      await loadTasks();
    } catch (err) {
      setError("Failed to delete task.");
    }
  };

  return (
    <div className="page">
      <div className="container">
        <header className="header">
          <div>
            <h1>Task Manager</h1>
            <p>
              Manage your tasks in one place.
            </p>
          </div>
        </header>

        <div className="layout">
          <aside>
            <TaskForm
              onTaskCreated={handleTaskCreated}
            />
          </aside>

          <main className="task-section">
            <div className="toolbar">
              <input
                type="search"
                placeholder="Search tasks..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />

              <select
                value={filter}
                onChange={(event) =>
                  setFilter(event.target.value)
                }
              >
                <option value="all">
                  All Tasks
                </option>

                <option value="pending">
                  Pending
                </option>

                <option value="completed">
                  Completed
                </option>
              </select>
            </div>

            {error && (
              <div className="error">
                {error}
              </div>
            )}

            {loading ? (
              <div className="empty">
                Loading tasks...
              </div>
            ) : tasks.length === 0 ? (
              <div className="empty">
                No tasks found.
              </div>
            ) : (
              <div className="task-list">
                {tasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleToggle}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default Tasks;