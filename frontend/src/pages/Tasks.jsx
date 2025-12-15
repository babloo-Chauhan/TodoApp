import { useEffect, useState } from "react";
import API from "../services/api";
import AddTask from "../components/AddTask";
import TaskList from "../components/TaskList";

export default function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [search, setSearch] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [editingId, setEditingId] = useState(null);

    const fetchTasks = async () => {
        const res = await API.get("/tasks");
        setTasks(res.data);
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const addTask = async () => {
        if (!title.trim()) return;
        await API.post("/tasks", { title, description });
        setTitle("");
        setDescription("");
        fetchTasks();
    };

    const updateTask = async () => {
        await API.put(`/tasks/${editingId}`, { title, description });
        setEditingId(null);
        setTitle("");
        setDescription("");
        fetchTasks();
    };

    const toggleStatus = async (task) => {
        await API.put(`/tasks/${task._id}`, {
            status: task.status === "pending" ? "completed" : "pending",
        });
        fetchTasks();
    };

    const deleteTask = async (id) => {
        await API.delete(`/tasks/${id}`);
        fetchTasks();
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h2 className="text-3xl font-bold text-center mb-6">
                 My Tasks
            </h2>

            {/* TWO COLUMN LAYOUT */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">

                {/* LEFT: ADD / UPDATE */}
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-xl font-semibold mb-4">
                        {editingId ? "Edit Task" : "Add Task"}
                    </h3>

                    <AddTask
                        title={title}
                        setTitle={setTitle}
                        description={description}
                        setDescription={setDescription}
                        editingId={editingId}
                        onAdd={addTask}
                        onUpdate={updateTask}
                    />
                </div>

                {/* RIGHT: SEARCH + LIST */}
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-xl font-semibold mb-4">
                        Task List
                    </h3>

                    <TaskList
                        tasks={tasks}
                        search={search}
                        setSearch={setSearch}
                        onToggle={toggleStatus}
                        onEdit={(task) => {
                            setEditingId(task._id);
                            setTitle(task.title);
                            setDescription(task.description);
                        }}
                        onDelete={deleteTask}
                    />
                </div>
            </div>
        </div>
    );
}
