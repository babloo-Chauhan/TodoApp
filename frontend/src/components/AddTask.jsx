export default function AddTask({
    title,
    setTitle,
    description,
    setDescription,
    editingId,
    onAdd,
    onUpdate,
}) {
    return (
        <div className="space-y-2 mb-4">
            <input
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <textarea
                className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="Task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            {editingId ? (
                <button
                    onClick={onUpdate}
                    className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600"
                >
                    Update Task
                </button>
            ) : (
                <button
                    onClick={onAdd}
                    className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                >
                    Add Task
                </button>
            )}
        </div>
    );
}
