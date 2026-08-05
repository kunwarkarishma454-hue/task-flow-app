"use client";

import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import { LuNotepadText } from "react-icons/lu";

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [boards, setBoards] = useState([]);
  const [newBoardTitle, setNewBoardTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  useEffect(() => {
    if (session) {
      fetchBoards();
    }
  }, [session]);

  const fetchBoards = async () => {
    try {
      const res = await fetch("/api/boards");
      const data = await res.json();
      setBoards(data.boards || []);
    } catch (error) {
      console.error("Boards load nahi hue", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBoard = async (e) => {
    e.preventDefault();
    if (!newBoardTitle.trim()) return;

    setCreating(true);
    try {
      const res = await fetch("/api/boards", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newBoardTitle }),
      });

      if (res.ok) {
        setNewBoardTitle("");
        fetchBoards();
      }
    } catch (error) {
      console.error("Board nahi bana", error);
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteBoard = async (e, boardId) => {
    e.preventDefault();
    e.stopPropagation();

    if (!confirm("Are you sure you want to delete this board? All tasks will be deleted.")) {
      return;
    }

    try {
      await fetch(`/api/boards/${boardId}`, { method: "DELETE" });
      fetchBoards();
    } catch (error) {
      console.error("Board delete nahi hua", error);
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-400 text-sm font-medium tracking-wide">Loading workspace...</p>
        </div>
      </div>
    );
  }

  if (!session) return null;

  // Gradient accents for board cards
  const cardAccents = [
    "from-blue-500 to-cyan-400",
    "from-emerald-500 to-teal-400",
    "from-amber-500 to-orange-400",
    "from-rose-500 to-pink-400",
    "from-violet-500 to-purple-400",
    "from-cyan-500 to-blue-400",
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Navigation Header */}
      <header className="bg-slate-900/60 backdrop-blur-md border-b border-slate-800/80 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
           
            <h1 className="text-lg font-bold tracking-tight text-white">
              DASHBOARD
            </h1>
          </div>

          <nav className="flex items-center gap-5">
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-sm font-semibold text-slate-200 leading-tight">
                {session?.user?.name ?? "User"}
              </span>
              <span className="text-xs text-slate-400">
                {session?.user?.email ?? ""}
              </span>
            </div>

            <button
              onClick={() => signOut({ callbackUrl: "/login" })}
              className="text-xs font-medium text-slate-300 bg-red-700 text-white border border-slate-700/60 hover:border-red-500/30 px-3.5 py-2 rounded-lg transition-all duration-200 shadow-sm flex items-center gap-1.5"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Section Header & Create Form */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-800/60">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Your Workspaces</h2>
            <p className="text-sm text-slate-400 mt-1">Select a board to manage tasks or create a new one.</p>
          </div>

          <form onSubmit={handleCreateBoard} className="flex gap-3 w-full md:w-auto">
            <input
              type="text"
              placeholder="Name your new board..."
              value={newBoardTitle}
              onChange={(e) => setNewBoardTitle(e.target.value)}
              className="flex-1 md:w-72 bg-slate-900 border border-slate-800 text-slate-100 placeholder-slate-500 px-4 py-2.5 rounded-xl shadow-inner text-sm focus:outline-none focus:border-blue-500/80 focus:ring-1 focus:ring-blue-500/80 transition-all"
            />
            <button
              type="submit"
              disabled={creating}
              className="bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-200 disabled:opacity-50 whitespace-nowrap active:scale-95"
            >
              {creating ? "Creating..." : "+ New Board"}
            </button>
          </form>
        </div>

        {/* Boards Grid or Empty State */}
        {boards.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 border border-dashed border-slate-800/80 rounded-2xl bg-slate-900/30 text-center">
            <div className="w-14 h-14 rounded-2xl bg-slate-800/60 flex items-center justify-center text-2xl mb-4 text-slate-400 border border-slate-700/50">
            <LuNotepadText />
              
            </div>
            <h3 className="text-base font-semibold text-slate-200">No boards created yet</h3>
            <p className="text-sm text-slate-400 mt-1 max-w-sm">
              Type a name in the form above and click "+ New Board" to start organizing your projects.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {boards.map((board, index) => (
              <Link
                key={board._id}
                href={`/board/${board._id}`}
                className="group relative bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between"
              >
                {/* Gradient Accent Line */}
                <div className={`h-1 w-full bg-gradient-to-r ${cardAccents[index % cardAccents.length]}`} />

                <div className="p-5 flex justify-between items-start gap-4">
                  <h3 className="font-semibold text-slate-100 group-hover:text-blue-400 transition-colors line-clamp-2">
                    {board.title}
                  </h3>
                  
                  <button
                    onClick={(e) => handleDeleteBoard(e, board._id)}
                    className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-400 hover:bg-red-500/10 p-1.5 rounded-lg transition-all duration-150"
                    title="Delete board"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>

                <div className="px-5 pb-4 pt-2 flex items-center justify-between text-xs text-slate-500 border-t border-slate-800/40">
                  <span>View project →</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}