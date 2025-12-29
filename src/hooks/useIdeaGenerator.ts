import { useState, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { HistoryItem } from "@/components/IdeaHistory";

interface GenerateParams {
  category: string;
  topic?: string;
  skillLevel?: string;
  mood?: string;
  ideaType?: string;
}

export function useIdeaGenerator() {
  const [idea, setIdea] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const generateIdea = useCallback(async (params: GenerateParams) => {
    const { category, topic, skillLevel, mood, ideaType } = params;

    if (!category) {
      toast.error("Please select a category first");
      return;
    }

    setIsLoading(true);
    setIdea(null);

    try {
      const { data, error } = await supabase.functions.invoke("generate-idea", {
        body: { 
          category,
          topic: topic && topic !== "any" ? topic : undefined,
          skillLevel: skillLevel && skillLevel !== "any" ? skillLevel : undefined,
          mood: mood || undefined,
          ideaType: ideaType && ideaType !== "any" ? ideaType : undefined,
        },
      });

      if (error) {
        console.error("Error generating idea:", error);
        toast.error("Failed to generate idea. Please try again.");
        return;
      }

      if (data?.error) {
        toast.error(data.error);
        return;
      }

      const newIdea = data?.idea || null;
      setIdea(newIdea);

      // Add to history
      if (newIdea) {
        const historyItem: HistoryItem = {
          id: crypto.randomUUID(),
          idea: newIdea,
          category,
          createdAt: new Date(),
        };
        setHistory(prev => [historyItem, ...prev].slice(0, 20)); // Keep last 20
      }
    } catch (err) {
      console.error("Error:", err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
    toast.success("History cleared");
  }, []);

  return {
    idea,
    isLoading,
    history,
    generateIdea,
    clearHistory,
  };
}
