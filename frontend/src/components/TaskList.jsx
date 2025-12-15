export default function TaskList({
    tasks,
    search,
    setSearch,
    onToggle,
    onEdit,
    onDelete,
}) {
    const filteredTasks = tasks.filter(
        (task) =>
            task.title.toLowerCase().includes(search.toLowerCase()) ||
            task.description.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <input
                className="w-full mb-4 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <ul className="space-y-3">
                {filteredTasks.length === 0 ? (
                    <p className="text-center text-gray-500">No tasks found</p>
                ) : (
                    filteredTasks.map((task) => (
                        <li key={task._id} className="bg-gray-50 p-3 rounded-lg">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3
                                        className={`font-semibold ${task.status === "completed"
                                                ? "line-through text-gray-400"
                                                : ""
                                            }`}
                                    >
                                        {task.title}
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        {task.description}
                                    </p>
                                </div>

                                <span
                                    className={`text-xs px-2 py-1 rounded-full ${task.status === "completed"
                                            ? "bg-green-100 text-green-600"
                                            : "bg-yellow-100 text-yellow-600"
                                        }`}
                                >
                                    {task.status}
                                </span>
                            </div>

                            <div className="flex gap-4 mt-2 text-sm">
                                <button
                                    onClick={() => onToggle(task)}
                                    className="text-purple-500 hover:underline"
                                >
                                    Toggle
                                </button>

                                <button
                                    onClick={() => onEdit(task)}
                                    className="text-blue-500 hover:underline"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={() => onDelete(task._id)}
                                    className="text-red-500 hover:underline"
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))
                )}
            </ul>
        </>
    );
}
