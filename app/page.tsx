"use client";

import React, { useState } from 'react';

// Define the shape of a task
interface Task {
  id: number;
  text: string;
  completed: boolean;
}

// --- CREATIVE INLINE SVGS (THEMED ICONS) ---

// Icon for deleting a task (Vault of Forgotten tasks)
const VaultIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5"
  >
    <path d="M3 6h18" />
    <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
    <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
  </svg>
);

// Icon for an uncompleted task (Unpolished Crystal)
const CrystalIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <path d="M15 2H9L5 8l1.5 1.5L9 11v5l3 3 3-3v-5l2.5-1.5L19 8l-4-6z" />
      <path d="M9 11l3-2 3 2" />
      <path d="M12 11v5" />
    </svg>
);

// Icon for a completed task (Shining Star)
const StarIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="none"
      className="w-5 h-5"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
);


export default function Home() {
  // State for the list of tasks
  const [tasks, setTasks] = useState<Task[]>([]);
  // State for the current input value
  const [inputValue, setInputValue] = useState('');

  // Function to add a new task (a new Crystal)
  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedValue = inputValue.trim();
    if (trimmedValue === '') return;

    const newTask: Task = {
      id: Date.now(),
      text: trimmedValue,
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setInputValue('');
  };

  // Function to toggle a task's completion status (polish the Crystal into a Star)
  const toggleTask = (id: number) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      ).sort((a, b) => {
        // Sort: Incomplete tasks (Crystals) first, then completed tasks (Stars)
        if (a.completed && !b.completed) return 1;
        if (!a.completed && b.completed) return -1;
        return 0;
      })
    );
  };

  // Function to delete a task (send to the Vault)
  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    // Main container with a dark, ethereal background
    <div className="flex min-h-screen items-center justify-center bg-gray-900 font-sans p-4">
      <main className="w-full max-w-lg p-6 sm:p-8 rounded-2xl shadow-2xl bg-gray-800 border-t border-purple-500/50 transition-colors duration-300">
        
        {/* --- Header with Creative Title --- */}
        <h1 className="text-4xl font-extrabold mb-8 border-b border-gray-700 pb-2">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
            Aetheria:
          </span>
          <span className="text-white ml-2">Task Sanctuary</span>
        </h1>

        {/* --- Add Task Form --- */}
        <form onSubmit={addTask} className="flex gap-3 mb-8">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Summon a new Crystal..."
            className="flex-grow p-3 border border-purple-500/50 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 transition duration-150 shadow-inner shadow-black/30"
            aria-label="New task input"
          />
          <button
            type="submit"
            className="bg-purple-600 text-white p-3 rounded-lg font-semibold hover:bg-purple-500 transition duration-150 shadow-lg shadow-purple-500/40 flex-shrink-0"
          >
            Summon
          </button>
        </form>

        {/* --- Task List --- */}
        <div className="space-y-3">
          {tasks.length === 0 ? (
            <p className="text-center text-purple-300 italic p-6 border-dashed border-2 border-purple-500/50 rounded-lg bg-gray-800/50">
              The Sanctuary is quiet. Summon your first Crystal.
            </p>
          ) : (
            tasks.map(task => (
              <div
                key={task.id}
                className={`flex items-center justify-between p-3 rounded-xl transition-all duration-500 border
                  ${task.completed 
                    ? 'bg-cyan-900/40 border-cyan-500/50 shadow-inner shadow-cyan-500/20' 
                    : 'bg-gray-700/50 border-gray-600 hover:bg-gray-700 hover:border-purple-400/50'}`
                }
              >
                {/* Task Text and Toggle Button */}
                <button 
                  className="flex items-center flex-grow text-left focus:outline-none" 
                  onClick={() => toggleTask(task.id)}
                  aria-label={`Toggle task completion for: ${task.text}`}
                >
                  {task.completed ? (
                    <StarIcon className="w-5 h-5 text-yellow-300 mr-3 flex-shrink-0 transition-transform duration-500 animate-pulse" />
                  ) : (
                    <CrystalIcon className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0 hover:text-cyan-400 transition-colors" />
                  )}
                  
                  <span 
                    className={`text-base font-medium break-words transition-colors duration-300
                    ${task.completed ? 'line-through text-gray-400' : 'text-white'}`}
                  >
                    {task.text}
                  </span>
                </button>

                {/* Delete Button (Send to Vault) */}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="text-gray-500 p-2 rounded-full hover:text-red-400 hover:bg-gray-700 transition duration-150 ml-4 flex-shrink-0"
                  aria-label={`Send to Vault: ${task.text}`}
                >
                  <VaultIcon className="w-5 h-5" />
                </button>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}