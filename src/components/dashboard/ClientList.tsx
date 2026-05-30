"use client";

import { useCopilot } from "@/context/CopilotContext";
import { ChevronRight, Calendar, User, Phone, Mail } from "lucide-react";
import clsx from "clsx";

export function ClientList() {
  const { clients, selectedClientId, selectClient } = useCopilot();

  return (
    <div className="w-full h-full p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Pharmacy Accounts
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            Manage your key B2B relationships and distribution network.
          </p>
        </div>
        <div className="flex gap-4">
          <button className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
            Filter
          </button>
          <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            Add Account
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-500 dark:text-slate-400">
              <th className="py-4 px-6">Account Name</th>
              <th className="py-4 px-6">Priority</th>
              <th className="py-4 px-6">Last Contact</th>
              <th className="py-4 px-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {clients.map((client) => {
              const isSelected = client.id === selectedClientId;
              return (
                <tr
                  key={client.id}
                  onClick={() => selectClient(client.id)}
                  className={clsx(
                    "group cursor-pointer transition-colors",
                    isSelected
                      ? "bg-indigo-50 dark:bg-indigo-500/10"
                      : "hover:bg-slate-50 dark:hover:bg-slate-700/50"
                  )}
                >
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold">
                        {client.name.charAt(0)}
                      </div>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {client.name}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span
                      className={clsx(
                        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
                        client.priority === "High" &&
                          "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
                        client.priority === "Medium" &&
                          "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
                        client.priority === "Low" &&
                          "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                      )}
                    >
                      {client.priority}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-sm text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      {new Date(client.lastContactDate).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="py-4 px-6 text-right">
                    <div className="flex items-center justify-end gap-2 text-slate-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      <span className="text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity mr-2">
                        View Insights
                      </span>
                      <ChevronRight className="w-5 h-5" />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
