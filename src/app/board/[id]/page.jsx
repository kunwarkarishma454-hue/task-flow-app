"use client";

import { useSession } from "next-auth/react";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function BoardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const params = useParams();
  const boardId = params.id;

  const [tasks, setTasks] = useState([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetchTasks();
    }
  }, [session, boardId]);

  const fetchTasks = async () => {
    try {
      const res = await fetch(`/api/tasks?boardId=${boardId}`);
      const data = await res.json();
      setTasks(data.tasks || []);
    } catch (error) {
      console.error("Tasks load nahi hue", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    setCreating(true);
    try {
      const res = await fetch("/api/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTaskTitle, boardId }),
      });

      if (res.ok) {
        setNewTaskTitle("");
        fetchTasks();
      }
    } catch (error) {
      console.error("Task not created", error);
    } finally {
      setCreating(false);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchTasks();
    } catch (error) {
      console.error("Status is not updated", error);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
      fetchTasks();
    } catch (error) {
      console.error("Task not deleted", error);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <div className="w-9 h-9 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 text-sm font-medium">Loading board...</p>
        </div>
      </div>
    );
  }

  if (!session) return null;

  const columns = [
    {
      key: "todo",
      label: "To Do",
      headerColor: "text-slate-800",
      dot: "bg-slate-400",
      accent: "from-slate-400 to-slate-300",
      badgeBg: "bg-slate-200/60 text-slate-700",
    },
    {
      key: "inprogress",
      label: "In Progress",
      headerColor: "text-amber-900",
      dot: "bg-amber-500",
      accent: "from-amber-400 to-orange-400",
      badgeBg: "bg-amber-100 text-amber-800",
    },
    {
      key: "done",
      label: "Done",
      headerColor: "text-emerald-900",
      dot: "bg-emerald-500",
      accent: "from-emerald-400 to-teal-400",
      badgeBg: "bg-emerald-100 text-emerald-800",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-900/80 text-slate-900 flex flex-col font-sans p-4 sm:p-6 md:p-10">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Navigation & Header */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:border-slate-300 px-3.5 py-2 rounded-xl transition-all shadow-sm"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Back to Dashboard</span>
          </Link>
        </div>

        {/* Task Creator Form */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-4 sm:p-5 mb-8 shadow-sm">
          <form onSubmit={handleCreateTask} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              placeholder="What needs to be done?"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="flex-1 bg-slate-50/50 border border-slate-200 text-slate-900 placeholder-slate-400 px-4 py-2.5 rounded-xl text-sm focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 transition-all"
            />
            <button
              type="submit"
              disabled={creating}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-sm hover:shadow transition-all duration-200 disabled:opacity-50 whitespace-nowrap active:scale-95 flex items-center justify-center gap-1.5"
            >
              <span>{creating ? "Adding..." : "+ Add Task"}</span>
            </button>
          </form>
        </div>

        {/* Board Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {columns.map((col) => {
            const columnTasks = tasks.filter((t) => t.status === col.key);
            return (
              <div
                key={col.key}
                className="bg-slate-100/70 border border-slate-200/70 rounded-2xl p-4 shadow-sm flex flex-col"
              >
                {/* Column Header */}
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-200">
                  <span className={`w-2.5 h-2.5 rounded-full ${col.dot}`}></span>
                  <h2 className={`font-semibold text-sm ${col.headerColor}`}>
                    {col.label}
                  </h2>
                  <span className={`ml-auto text-xs font-semibold px-2.5 py-0.5 rounded-full ${col.badgeBg}`}>
                    {columnTasks.length}
                  </span>
                </div>

                {/* Column Items */}
                <div className="space-y-3 min-h-[120px]">
                  {columnTasks.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-8 border border-dashed border-slate-300/70 rounded-xl bg-white/40 text-center">
                      <p className="text-xs text-slate-400">No tasks here</p>
                    </div>
                  ) : (
                    columnTasks.map((task) => (
                      <div
                        key={task._id}
                        className="group relative bg-white border border-slate-200 hover:border-slate-300 rounded-xl overflow-hidden p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 flex flex-col justify-between"
                      >
                        {/* Soft Color Bar */}
                        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${col.accent}`} />

                        <p className="text-sm font-medium text-slate-800 mb-3.5 leading-relaxed break-words">
                          {task.title}
                        </p>

                        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                          {/* Status Picker */}
                          <select
                            value={task.status}
                            onChange={(e) => handleStatusChange(task._id, e.target.value)}
                            className="text-xs bg-slate-50 border border-slate-200 text-slate-600 rounded-lg px-2 py-1 focus:outline-none focus:border-slate-400 transition cursor-pointer"
                          >
                            <option value="todo">To Do</option>
                            <option value="inprogress">In Progress</option>
                            <option value="done">Done</option>
                          </select>

                          {/* Delete Button */}
                          <button
                            onClick={() => handleDelete(task._id)}
                            className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-all duration-150"
                            title="Delete task"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}