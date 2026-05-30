"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ThumbsUp, ThumbsDown, AlertTriangle } from "lucide-react";
import { InsightData, useCopilot, FeedbackType } from "@/context/CopilotContext";
import clsx from "clsx";

function ConfidenceBadge({ score }: { score: number }) {
  const percentage = Math.round(score * 100);
  
  let colorClass = "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
  if (score < 0.8) {
    colorClass = "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400";
  }

  return (
    <div className={clsx("inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider", colorClass)}>
      {percentage}% Confidence
    </div>
  );
}

function FeedbackWidget({ insightId }: { insightId: string }) {
  const { insightFeedback, setFeedback } = useCopilot();
  const currentFeedback = insightFeedback[insightId];

  return (
    <div className="flex items-center gap-1 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
      <span className="text-xs text-slate-400 mr-2">Was this helpful?</span>
      
      <button
        onClick={(e) => {
          e.stopPropagation();
          setFeedback(insightId, "up");
        }}
        className={clsx(
          "p-1.5 rounded-md transition-colors",
          currentFeedback === "up" 
            ? "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" 
            : "text-slate-400 hover:text-green-600 hover:bg-slate-100 dark:hover:bg-slate-800"
        )}
      >
        <ThumbsUp className="w-3.5 h-3.5" />
      </button>
      
      <button
        onClick={(e) => {
          e.stopPropagation();
          setFeedback(insightId, "down");
        }}
        className={clsx(
          "p-1.5 rounded-md transition-colors",
          currentFeedback === "down" 
            ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" 
            : "text-slate-400 hover:text-red-600 hover:bg-slate-100 dark:hover:bg-slate-800"
        )}
      >
        <ThumbsDown className="w-3.5 h-3.5" />
      </button>

      <button
        onClick={(e) => {
          e.stopPropagation();
          setFeedback(insightId, "flag");
        }}
        className={clsx(
          "p-1.5 rounded-md transition-colors ml-auto flex items-center gap-1.5 text-xs font-medium",
          currentFeedback === "flag" 
            ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" 
            : "text-slate-400 hover:text-amber-600 hover:bg-slate-100 dark:hover:bg-slate-800"
        )}
      >
        <AlertTriangle className="w-3.5 h-3.5" />
        <span>Report Inaccuracy</span>
      </button>
    </div>
  );
}

function SupportingDataVisualizer({ data }: { data: InsightData["supportingData"] }) {
  if (data.type === "trend_chart" && data.dataPoints) {
    const maxVal = Math.max(...data.dataPoints.map(d => d.quantity));
    
    return (
      <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
        <p className="text-xs font-medium text-slate-500 mb-3">{data.description}</p>
        <div className="flex items-end gap-2 h-24">
          {data.dataPoints.map((point, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-indigo-100 dark:bg-indigo-900/30 rounded-t-sm relative group flex items-end justify-center h-full">
                <motion.div 
                  initial={{ height: 0 }}
                  animate={{ height: `${(point.quantity / maxVal) * 100}%` }}
                  transition={{ duration: 0.5, delay: 0.1 * idx }}
                  className="w-full bg-indigo-500 rounded-t-sm"
                />
                {/* Tooltip */}
                <div className="absolute -top-8 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {point.quantity} units
                </div>
              </div>
              <span className="text-[10px] text-slate-400 font-medium">
                {new Date(point.date).toLocaleDateString(undefined, { month: 'short' })}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (data.type === "activity_log" && data.events) {
    return (
      <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
        <p className="text-xs font-medium text-slate-500 mb-3">{data.description}</p>
        <div className="space-y-3">
          {data.events.map((event, idx) => (
            <div key={idx} className="flex gap-3 text-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5 shrink-0" />
              <div>
                <p className="text-slate-900 dark:text-slate-200 font-medium">{event.action}</p>
                <p className="text-xs text-slate-500">"{event.document}" • {new Date(event.time).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (data.type === "market_summary") {
    return (
      <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-100 dark:border-slate-700/50">
        <p className="text-sm text-slate-600 dark:text-slate-300 italic">
          "{data.description}"
        </p>
      </div>
    );
  }

  return null;
}

export function InsightCard({ insight }: { insight: InsightData }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-sm overflow-hidden"
    >
      <div 
        className="p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                {insight.category.replace('_', ' ')}
              </span>
              <ConfidenceBadge score={insight.confidenceScore} />
            </div>
            <p className="text-[15px] leading-relaxed text-slate-900 dark:text-slate-100 font-medium">
              {insight.title}
            </p>
          </div>
          <button className={clsx("p-1 text-slate-400 transition-transform", isExpanded && "rotate-180")}>
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <SupportingDataVisualizer data={insight.supportingData} />
            </motion.div>
          )}
        </AnimatePresence>

        <FeedbackWidget insightId={insight.id} />
      </div>
    </motion.div>
  );
}
