"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    useEffect(() => {
        loadTasks();
    }, []);

    // Load all tasks
    async function loadTasks() {

        const token = localStorage.getItem("token");

        const response = await axios.get(
            "http://127.0.0.1:8000/api/tasks/",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setTasks(response.data);
    }

    // Create new task
    async function createTask() {

        if (title.trim() === "") return;

        const token = localStorage.getItem("token");

        await axios.post(
            "http://127.0.0.1:8000/api/tasks/",
            {
                title: title,
                description: ""
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        setTitle("");
        loadTasks();
    }

    // Delete task
    async function deleteTask(id) {

        const token = localStorage.getItem("token");

        await axios.delete(
            `http://127.0.0.1:8000/api/tasks/${id}/`,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        loadTasks();
    }

    // Complete task
    async function completeTask(task) {

        const token = localStorage.getItem("token");

        await axios.patch(
            `http://127.0.0.1:8000/api/tasks/${task.id}/`,
            {
                completed: !task.completed
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        loadTasks();
    }

    return (
        <div style={{ padding: "20px" }}>

            <h1>Task Manager</h1>

            <input
                type="text"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button onClick={createTask}>
                Add Task
            </button>

            <hr />

            {tasks.map((task) => (

                <div
                    key={task.id}
                    style={{
                        marginBottom: "15px",
                        border: "1px solid gray",
                        padding: "10px"
                    }}
                >

                    <h3>{task.title}</h3>

                    <p>
                        Status :
                        {task.completed ? " ✅ Completed" : " ❌ Pending"}
                    </p>

                    <button onClick={() => completeTask(task)}>
                        {task.completed ? "Undo" : "Complete"}
                    </button>

                    <button
                        onClick={() => deleteTask(task.id)}
                        style={{ marginLeft: "10px" }}
                    >
                        Delete
                    </button>

                </div>

            ))}

        </div>
    );
}