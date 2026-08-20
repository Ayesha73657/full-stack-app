function TaskItem({
  task,
  onToggle,
  onDelete,
}) {
  return (
    <div
      className={`task-item ${
        task.completed ? "completed" : ""
      }`}
    >
      <div className="task-content">
        <h3>{task.title}</h3>

        {task.description && (
          <p>{task.description}</p>
        )}

        <small>
          Created:{" "}
          {new Date(
            task.created_at
          ).toLocaleString()}
        </small>
      </div>

      <div className="task-actions">
        <button
          className="complete-button"
          onClick={() => onToggle(task.id)}
        >
          {task.completed
            ? "Mark Pending"
            : "Complete"}
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
