import Link from "next/link";
import { Navigation } from "./components/ui/Navigation";
import { LuNotebookPen } from "react-icons/lu";
import { ImCheckboxChecked } from "react-icons/im";
import { BiSolidCategory } from "react-icons/bi";
import { FaTasks } from "react-icons/fa";
import Image from "next/image";
import { Footer } from "./components/Footer";

export default function Home() {
  const features = [
    {
      id: 1,
      icon: (
        <LuNotebookPen className="w-6 h-6 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-300" />
      ),
      title: "Create Boards",
      description:
        "Spin up dedicated boards for every project — personal or team-based. Everything stays organized in one clean workspace.",
      stat: "Unlimited boards",
      gradient: "from-blue-500 to-cyan-400",
      bgGlow: "group-hover:bg-blue-50/80 dark:group-hover:bg-blue-950/30",
      borderHover: "hover:border-blue-300 dark:hover:border-blue-700",
      accentBg: "bg-blue-100 dark:bg-blue-900/40",
      badgeColor:
        "bg-blue-50 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300",
    },
    {
      id: 2,
      icon: (
        <ImCheckboxChecked className="w-6 h-6 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-300" />
      ),
      title: "Add Tasks",
      description:
        "Break work into tasks, set due dates, and assign priorities — so nothing important ever slips through the cracks.",
      stat: "Priority tagging",
      gradient: "from-purple-500 to-pink-400",
      bgGlow: "group-hover:bg-purple-50/80 dark:group-hover:bg-purple-950/30",
      borderHover: "hover:border-purple-300 dark:hover:border-purple-700",
      accentBg: "bg-purple-100 dark:bg-purple-900/40",
      badgeColor:
        "bg-purple-50 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300",
    },
    {
      id: 3,
      icon: (
        <BiSolidCategory className="w-6 h-6 text-orange-600 dark:text-orange-400 group-hover:scale-110 transition-transform duration-300" />
      ),
      title: "Track Status",
      description:
        "Move tasks across To Do, In Progress, and Done. Watch your project's progress unfold in real time.",
      stat: "Live status updates",
      gradient: "from-orange-500 to-amber-400",
      bgGlow: "group-hover:bg-orange-50/80 dark:group-hover:bg-orange-950/30",
      borderHover: "hover:border-orange-300 dark:hover:border-orange-700",
      accentBg: "bg-orange-100 dark:bg-orange-900/40",
      badgeColor:
        "bg-orange-50 text-orange-700 dark:bg-orange-900/50 dark:text-orange-300",
    },
    {
      id: 4,
      icon: (
        <FaTasks className="w-6 h-6 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform duration-300" />
      ),
      title: "Easy to Maintain",
      description:
        "A distraction-free, minimal interface built for speed — so you spend less time managing and more time doing.",
      stat: "Zero learning curve",
      gradient: "from-emerald-500 to-teal-400",
      bgGlow: "group-hover:bg-emerald-50/80 dark:group-hover:bg-emerald-950/30",
      borderHover: "hover:border-emerald-300 dark:hover:border-emerald-700",
      accentBg: "bg-emerald-100 dark:bg-emerald-900/40",
      badgeColor:
        "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Navbar */}
      <Navigation />

      {/* Hero Section */}
      <div className="relative w-full h-screen">
        {/* Background image layer */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/background.webp')" }}
        />

        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/30" />

        {/* Content */}
        <div className="relative z-10 flex items-center justify-center h-full px-6">
          <div className="max-w-2xl text-center">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-3 py-1 rounded-full mb-5">
              Simple. Fast. Organized.
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight">
              Organize your work, <span>one board at a time</span>
            </h2>
            <p className="text-slate-200 text-lg mb-8">
              Create boards, add tasks, and track your progress — all in one
              clean, distraction-free workspace.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 shadow-sm transition font-medium"
              >
                Get Started — It&apos;s Free
              </Link>
              <Link
                href="/login"
                className="bg-white text-slate-700 px-6 py-3 rounded-xl hover:bg-slate-50 border border-slate-200 transition font-medium"
              >
                I have an account
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-16  ">
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
            Everything you need to stay productive
          </h3>
          <p className="text-slate-600 dark:text-slate-400 text-base">
            Designed to help you focus on execution rather than process
            overhead.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => {
            return (
              <div
                key={feature.id}
                className={`group relative p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:hover:shadow-2xl dark:hover:shadow-black/50 cursor-pointer flex flex-col justify-between overflow-hidden ${feature.borderHover} ${feature.bgGlow}`}
              >
                {/* Top dynamic gradient line indicator */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                />

                <div>
                  {/* Icon & Stat Badge Header */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`p-3 rounded-xl ${feature.accentBg} transition-transform duration-300 group-hover:scale-105`}
                    >
                      {feature.icon}
                    </div>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full ${feature.badgeColor}`}
                    >
                      {feature.stat}
                    </span>
                  </div>

                  {/* Title */}
                  <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                    {feature.title}
                  </h4>

                  {/* Description */}
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <section className="border-t">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 px-6 max-w-2xl mx-auto py-20">
          <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-10 rounded-2xl">
            <p className="text-blue-600 font-semibold uppercase tracking-widest mb-2">
              Why Choose Task-Flow
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Stay Organized. Work Smarter.
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-8">
              {" "}
              Task-Flow is designed to simplify the way you manage your daily
              tasks and stay organized. Whether you're planning personal goals,
              tracking work assignments, or managing multiple projects, our
              intuitive interface makes it easy to create, organize, and update
              tasks in just a few clicks. With a clean design, fast performance,
              and seamless task management features, Task-Flow helps you focus
              on what truly matters instead of wasting time on complicated
              tools. Easily add, edit, delete, and prioritize tasks while
              keeping everything organized in one place. Built with modern web
              technologies, Task-Flow offers a smooth, responsive experience
              across devices, making it a reliable productivity companion for
              students, professionals, and teams alike. Stay organized, save
              time, and achieve more with Task-Flow—your smarter way to manage
              every task.
            </p>
          </div>
        </div>
      </section>
      <Footer/>
    </div>
  );
}
