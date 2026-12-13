import { LayoutDashboard, Play, Settings, ListTodo, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const sidebarItems = [
  { icon: LayoutDashboard, label: 'Dashboard', key: 'dashboard' },
  { icon: ListTodo, label: 'Tasks', key: 'tasks' },
  { icon: Settings, label: 'Settings', key: 'settings' },
];

const initialTasks = ['Design new landing page', 'Fix API bug', 'Review PR'];

export default function Hero({ openDemoModal }) {
  const [activeSidebar, setActiveSidebar] = useState(null);
  const [tasks, setTasks] = useState(initialTasks);
  const [progress, setProgress] = useState(75);
  const [settingsSpin, setSettingsSpin] = useState(0);

  const handleSidebarClick = (key, isSettings) => {
    setActiveSidebar(key);
    if (isSettings) {
      setSettingsSpin((prev) => prev + 360);
    }
  };

  const handleAddTask = () => {
    const newTask = 'New Task Added!';
    setTasks((prev) => [...prev, newTask]);
    setProgress(80);
  };

  return (
    <section className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
          {/* Left column: copy */}
          <div className="lg:col-span-1 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-gray-400 text-xs font-semibold mb-8 border border-white/10">
              New: Version 2.0 is live
            </div>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6 tracking-tight text-white">
              Stop Drowning in Tasks. Start Achieving Your Goals.
            </h1>
            <p className="text-lg text-gray-400 max-w-lg mt-6 leading-relaxed">
              The only task manager designed specifically for freelancers and fast-moving teams. Organize, track, and deliver on time, every time.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <button
                onClick={openDemoModal}
                className="btn-white text-center"
              >
                Download Free Demo
              </button>
              <button className="group relative flex items-center gap-2 btn-dark-outline">
                Learn More
                <motion.span
                  className="text-gray-400"
                  initial={{ x: 0 }}
                  whileHover={{ x: 4 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                >
                  →
                </motion.span>
              </button>
            </div>
          </div>

          {/* Right column: Realistic Fake App UI */}
          <div className="lg:col-span-1 mt-24 lg:mt-0 flex justify-center">
            <div className="relative w-full max-w-lg">
              {/* Soft shadow behind window */}
              <div
                className="absolute -inset-0.5 bg-black/40 rounded-2xl blur-[40px] -z-10 opacity-60"
              />
              {/* Fake App Window - realistic dark desktop window */}
              <div className="shadow-window bg-[#111111] border border-white/10 rounded-2xl w-full max-w-sm h-[680px] flex flex-col overflow-hidden">
                {/* Window title bar */}
                <div className="flex items-center gap-2.5 px-5 py-3.5 bg-[#0A0A0A] border-b border-white/10 shrink-0">
                  <div className="w-3 h-3 rounded-full bg-red-500/40" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                  <div className="w-3 h-3 rounded-full bg-green-500/40" />
                </div>

                <div className="flex flex-1 overflow-hidden bg-[#161616]">
                  {/* Sidebar */}
                  <div className="w-20 bg-[#0A0A0A] border-r border-white/10 p-3 flex flex-col gap-2 shrink-0">
                    {sidebarItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = activeSidebar === item.key;
                      const isSettings = item.key === 'settings';
                      return (
                        <motion.button
                          key={item.key}
                          onClick={() => handleSidebarClick(item.key, isSettings)}
                          whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                          whileTap={{ scale: 0.95 }}
                          rotate={isSettings ? settingsSpin : 0}
                          className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-300 ${
                            isActive
                              ? 'bg-white/10 border-l-2 border-white pl-2 pr-2'
                              : 'text-gray-500 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <motion.span
                            whileHover={{ scale: 1.2 }}
                            style={{ color: isActive ? 'white' : 'inherit' }}
                          >
                            <Icon size={18} />
                          </motion.span>
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Main area */}
                  <div className="flex-1 p-8 overflow-y-auto min-w-0">
                    <div className="flex items-center justify-between mb-8">
                      <h2 className="text-lg font-semibold text-white tracking-tight">Today</h2>
                      <button
                        onClick={handleAddTask}
                        className="w-9 h-9 rounded-xl bg-white/5 text-gray-400 flex items-center justify-center hover:bg-white/10 hover:text-white transition-colors"
                        aria-label="Add task"
                      >
                        <Plus size={17} strokeWidth={2} />
                      </button>
                    </div>

                    <AnimatePresence mode="wait">
                      {tasks.map((task, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 10, scale: 0.95 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -10, scale: 0.95 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                          className="flex items-center gap-3.5 mb-3.5 p-3.5 rounded-xl bg-[#0A0A0A] border border-white/10 transition-colors"
                        >
                          <div className="w-5.5 h-5.5 rounded-lg border border-white/20 flex items-center justify-center shrink-0">
                            <div className="w-3 h-3 rounded-full bg-white/20" />
                          </div>
                          <span className="text-sm text-gray-300 leading-snug">{task}</span>
                        </motion.div>
                      ))}
                    </AnimatePresence>

                    <div className="mt-10 pt-8 border-t border-white/10">
                      <div className="flex justify-between text-xs text-gray-500 mb-3">
                        <span>Progress</span>
                        <span className="text-white">{progress}%</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden relative">
                        <motion.div
                          className="h-full bg-white rounded-full"
                          animate={{ width: `${progress}%` }}
                          transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
