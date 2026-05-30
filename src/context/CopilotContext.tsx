"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import mockData from "@/data/mock_data.json";

export type FeedbackType = "up" | "down" | "flag" | null;

export interface DataPoint {
  date: string;
  quantity: number;
}

export interface ActivityEvent {
  time: string;
  action: string;
  document: string;
}

export interface InsightData {
  id: string;
  category: string;
  title: string;
  confidenceScore: number;
  supportingData: {
    type: "trend_chart" | "activity_log" | "market_summary";
    description: string;
    dataPoints?: DataPoint[];
    events?: ActivityEvent[];
  };
}

export interface Client {
  id: string;
  name: string;
  lastContactDate: string;
  priority: string;
  insights: InsightData[];
}

interface CopilotContextType {
  clients: Client[];
  selectedClientId: string | null;
  selectedClient: Client | null;
  isSidebarOpen: boolean;
  isAnalyzing: boolean;
  insightFeedback: Record<string, FeedbackType>;
  selectClient: (id: string | null) => void;
  closeSidebar: () => void;
  setFeedback: (insightId: string, feedback: FeedbackType) => void;
}

const CopilotContext = createContext<CopilotContextType | undefined>(undefined);

export function CopilotProvider({ children }: { children: ReactNode }) {
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [insightFeedback, setInsightFeedback] = useState<Record<string, FeedbackType>>({});

  useEffect(() => {
    // Load mock data
    setClients(mockData.clients as Client[]);
  }, []);

  const selectClient = (id: string | null) => {
    setSelectedClientId(id);
    if (id) {
      setIsSidebarOpen(true);
      setIsAnalyzing(true);
      // Simulate API call for insights (exactly 2 seconds for demo video)
      setTimeout(() => {
        setIsAnalyzing(false);
      }, 2000);
    } else {
      setIsSidebarOpen(false);
    }
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
    setSelectedClientId(null);
  };

  const setFeedback = (insightId: string, feedback: FeedbackType) => {
    setInsightFeedback((prev) => ({
      ...prev,
      [insightId]: prev[insightId] === feedback ? null : feedback,
    }));
  };

  const selectedClient = clients.find((c) => c.id === selectedClientId) || null;

  return (
    <CopilotContext.Provider
      value={{
        clients,
        selectedClientId,
        selectedClient,
        isSidebarOpen,
        isAnalyzing,
        insightFeedback,
        selectClient,
        closeSidebar,
        setFeedback,
      }}
    >
      {children}
    </CopilotContext.Provider>
  );
}

export function useCopilot() {
  const context = useContext(CopilotContext);
  if (context === undefined) {
    throw new Error("useCopilot must be used within a CopilotProvider");
  }
  return context;
}
