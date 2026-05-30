"use client";

import { useCopilot } from "@/context/CopilotContext";
import { Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { InsightCard } from "./InsightCard";

export function CopilotSidebar() {
  const {
    isSidebarOpen,
    isAnalyzing,
    selectedClient,
    closeSidebar,
  } = useCopilot();

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSidebar}
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%", opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.5 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-[450px] bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold leading-none">
                    Sales Insights Copilot
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Powered by Gemini 3.1 Pro
                  </p>
                </div>
              </div>
              <button
                onClick={closeSidebar}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6">
              {selectedClient && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">
                    Analyzing Account
                  </h3>
                  <p className="text-xl font-semibold text-slate-900 dark:text-white">
                    {selectedClient.name}
                  </p>
                </div>
              )}

              {isAnalyzing ? (
                <div className="flex flex-col items-center justify-center h-48 space-y-4">
                  <div className="relative w-12 h-12">
                    <motion.div
                      animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 1, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="absolute inset-0 bg-indigo-400/20 rounded-full blur-xl"
                    />
                    <Sparkles className="w-12 h-12 text-indigo-500 animate-pulse relative z-10" />
                  </div>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm font-medium text-slate-600 dark:text-slate-300 text-center"
                  >
                    Analyzing recent interactions <br />& inventory cycles...
                  </motion.p>
                </div>
              ) : (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: {
                        staggerChildren: 0.15,
                      },
                    },
                  }}
                  className="space-y-4"
                >
                  {selectedClient?.insights.map((insight) => (
                    <InsightCard key={insight.id} insight={insight} />
                  ))}
                  
                  {selectedClient?.insights.length === 0 && (
                    <div className="text-center py-12 text-slate-500">
                      No actionable insights found for this account right now.
                    </div>
                  )}
                </motion.div>
              )}
            </div>
            
            {/* Footer */}
            <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50">
              <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium transition-colors shadow-sm shadow-indigo-600/20">
                Log Call with Account
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
