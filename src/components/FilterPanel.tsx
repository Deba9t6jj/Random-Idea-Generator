import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { topics, skillLevels, moods, ideaTypes } from "@/lib/ideaData";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  category: string;
  topic: string;
  skillLevel: string;
  mood: string;
  ideaType: string;
  onTopicChange: (value: string) => void;
  onSkillLevelChange: (value: string) => void;
  onMoodChange: (value: string) => void;
  onIdeaTypeChange: (value: string) => void;
}

export function FilterPanel({
  category,
  topic,
  skillLevel,
  mood,
  ideaType,
  onTopicChange,
  onSkillLevelChange,
  onMoodChange,
  onIdeaTypeChange,
}: FilterPanelProps) {
  const categoryTopics = topics[category] || [];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Mood Selection - Visual badges */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">
          How are you feeling?
        </label>
        <div className="flex flex-wrap gap-2">
          {moods.map((m) => (
            <Badge
              key={m.id}
              variant={mood === m.id ? "default" : "outline"}
              className={cn(
                "cursor-pointer transition-all hover:scale-105 py-2 px-3",
                mood === m.id && "gradient-bg border-0"
              )}
              onClick={() => onMoodChange(mood === m.id ? "" : m.id)}
            >
              {m.label}
            </Badge>
          ))}
        </div>
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Topic */}
        {categoryTopics.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-muted-foreground mb-2">
              Topic
            </label>
            <Select value={topic} onValueChange={onTopicChange}>
              <SelectTrigger className="w-full bg-card">
                <SelectValue placeholder="Any topic" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any topic</SelectItem>
                {categoryTopics.map((t) => (
                  <SelectItem key={t} value={t}>{t}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {/* Skill Level */}
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Skill Level
          </label>
          <Select value={skillLevel} onValueChange={onSkillLevelChange}>
            <SelectTrigger className="w-full bg-card">
              <SelectValue placeholder="Any level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any level</SelectItem>
              {skillLevels.map((level) => (
                <SelectItem key={level} value={level}>{level}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Idea Type */}
        <div>
          <label className="block text-sm font-medium text-muted-foreground mb-2">
            Idea Style
          </label>
          <Select value={ideaType} onValueChange={onIdeaTypeChange}>
            <SelectTrigger className="w-full bg-card">
              <SelectValue placeholder="Any style" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="any">Any style</SelectItem>
              {ideaTypes.map((type) => (
                <SelectItem key={type.id} value={type.id}>{type.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
