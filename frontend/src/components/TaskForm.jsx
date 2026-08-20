import { useState } from "react";

function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError("Task title is required.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await onTaskCreated({
        title: title.trim(),
        description: description.trim() || null,
      });

      setTitle("");
      setDescription("");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Failed to create task."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      className="task-form"
      onSubmit={handleSubmit}
    >
      <h2>Add Task</h2>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(event) =>
          setTitle(event.target.value)
        }
        maxLength={255}
      />

      <textarea
        placeholder="Description (optional)"
        value={description}
        onChange={(event) =>
          setDescription(event.target.value)
        }
        rows={4}
      />

      <button
        type="submit"
        disabled={loading}
      >
        {loading ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
}

export default TaskForm;
