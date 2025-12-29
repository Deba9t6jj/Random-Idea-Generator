import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  color: "primary" | "secondary" | "accent" | "muted";
  isSelected: boolean;
  onClick: () => void;
}

const gradientStyles = {
  primary: {
    border: "from-orange-500 via-red-500 to-pink-500",
    glow: "hover:shadow-[0_0_30px_rgba(249,115,22,0.4)]",
    selectedGlow: "shadow-[0_0_40px_rgba(249,115,22,0.6)]",
    icon: "from-orange-500 to-red-500",
    iconBg: "bg-gradient-to-br from-orange-500/20 to-red-500/20",
  },
  secondary: {
    border: "from-purple-500 via-violet-500 to-blue-500",
    glow: "hover:shadow-[0_0_30px_rgba(139,92,246,0.4)]",
    selectedGlow: "shadow-[0_0_40px_rgba(139,92,246,0.6)]",
    icon: "from-purple-500 to-violet-500",
    iconBg: "bg-gradient-to-br from-purple-500/20 to-violet-500/20",
  },
  accent: {
    border: "from-yellow-400 via-orange-400 to-amber-500",
    glow: "hover:shadow-[0_0_30px_rgba(251,191,36,0.4)]",
    selectedGlow: "shadow-[0_0_40px_rgba(251,191,36,0.6)]",
    icon: "from-yellow-400 to-orange-400",
    iconBg: "bg-gradient-to-br from-yellow-400/20 to-orange-400/20",
  },
  muted: {
    border: "from-pink-400 via-rose-400 to-red-400",
    glow: "hover:shadow-[0_0_30px_rgba(244,114,182,0.4)]",
    selectedGlow: "shadow-[0_0_40px_rgba(244,114,182,0.6)]",
    icon: "from-pink-400 to-rose-400",
    iconBg: "bg-gradient-to-br from-pink-400/20 to-rose-400/20",
  },
};

export function CategoryCard({
  title,
  description,
  icon: Icon,
  color,
  isSelected,
  onClick,
}: CategoryCardProps) {
  const styles = gradientStyles[color];

  return (
    <button
      onClick={onClick}
      className={cn(
        "relative p-[2px] rounded-2xl transition-all duration-500 group",
        "hover:scale-[1.05] active:scale-[0.98]",
        "text-left w-full",
        styles.glow,
        isSelected && styles.selectedGlow
      )}
    >
      {/* Gradient border */}
      <div
        className={cn(
          "absolute inset-0 rounded-2xl bg-gradient-to-br opacity-60 transition-opacity duration-500",
          "group-hover:opacity-100",
          styles.border,
          isSelected && "opacity-100"
        )}
      />

      {/* Inner card content */}
      <div
        className={cn(
          "relative rounded-[14px] p-5 h-full",
          "bg-card/95 backdrop-blur-xl",
          "transition-all duration-500"
        )}
      >
        {/* Glowing icon */}
        <div
          className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
            "transition-all duration-500",
            "group-hover:scale-110 group-hover:rotate-3",
            styles.iconBg
          )}
        >
          <Icon
            className={cn(
              "w-6 h-6 transition-all duration-500",
              "bg-gradient-to-br bg-clip-text",
              styles.icon
            )}
            style={{
              filter: isSelected ? "drop-shadow(0 0 8px currentColor)" : "none",
            }}
          />
        </div>

        {/* Title */}
        <h3
          className={cn(
            "font-display font-bold text-base mb-2 text-foreground",
            "transition-all duration-300",
            "group-hover:translate-x-1"
          )}
        >
          {title}
        </h3>

        {/* Description */}
        <p
          className={cn(
            "text-xs text-muted-foreground leading-relaxed line-clamp-2",
            "transition-all duration-300 delay-75",
            "group-hover:text-foreground/70"
          )}
        >
          {description}
        </p>

        {/* Selected indicator */}
        {isSelected && (
          <div className="absolute top-3 right-3">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-primary to-secondary animate-pulse" />
            <div className="absolute inset-0 w-3 h-3 rounded-full bg-gradient-to-br from-primary to-secondary animate-ping opacity-75" />
          </div>
        )}
      </div>
    </button>
  );
}
