import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";

function TodoItem({
  id,
  name,
  isComplete,
  onToggleCompleted,
  onDelete,
}) {
  return (
    <li className="flex items-center justify-between gap-4">
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={isComplete}
          onChange={() => onToggleCompleted(id)}
        />
        <span>{name}</span>
      </label>
      <button
        type="button"
        className="text-gray-500 hover:text-gray-700 active:text-gray-800"
        title={`Delete ${name}`}
        onClick={() => onDelete(id)}
      >
        <FontAwesomeIcon icon={faTrash} title={`Delete ${name}`} />
      </button>
    </li>
  );
}

export default TodoItem;
