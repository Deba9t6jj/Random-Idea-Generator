import { Copy, RefreshCw, Sparkles, Share2, Star, Twitter, Linkedin, Link } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { useState } from "react";

interface IdeaDisplayProps {
  idea: string | null;
  isLoading: boolean;
  onRegenerate: () => void;
}

export function IdeaDisplay({ idea, isLoading, onRegenerate }: IdeaDisplayProps) {
  const [rating, setRating] = useState<number>(0);

  const copyToClipboard = () => {
    if (idea) {
      navigator.clipboard.writeText(idea);
      toast.success("Idea copied to clipboard!");
    }
  };

  const shareToTwitter = () => {
    if (idea) {
      const text = encodeURIComponent(`💡 Here's a creative idea: "${idea.slice(0, 200)}${idea.length > 200 ? '...' : ''}"\n\nGenerated with Random Idea Generator`);
      window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
    }
  };

  const shareToLinkedIn = () => {
    if (idea) {
      const text = encodeURIComponent(idea);
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}&summary=${text}`, '_blank');
    }
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success("Link copied!");
  };

  const handleRating = (stars: number) => {
    setRating(stars);
    toast.success(`Rated ${stars} stars!`);
  };

  if (!idea && !isLoading) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl gradient-bg flex items-center justify-center animate-bounce-subtle">
          <Sparkles className="w-8 h-8 text-primary-foreground" />
        </div>
        <h3 className="font-display font-semibold text-lg mb-2 text-foreground">
          Ready to Spark Creativity?
        </h3>
        <p className="text-muted-foreground">
          Select a category, customize your filters, and generate your unique idea!
        </p>
      </div>
    );
  }

  return (
    <div className={cn(
      "glass-card rounded-2xl p-8 transition-all duration-500",
      idea && "animate-scale-in"
    )}>
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-8">
          <div className="relative w-16 h-16 mb-4">
            <div className="absolute inset-0 rounded-full gradient-bg animate-pulse opacity-50" />
            <div className="absolute inset-2 rounded-full bg-card flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-primary animate-spin" />
            </div>
          </div>
          <p className="text-muted-foreground animate-pulse">
            Generating your idea...
          </p>
        </div>
      ) : (
        <>
          <div className="flex items-start gap-4 mb-6">
            <div className="w-10 h-10 rounded-xl gradient-bg flex-shrink-0 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <p className="text-lg leading-relaxed text-foreground font-medium flex-1">
              {idea}
            </p>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-6">
            <span className="text-sm text-muted-foreground mr-2">Rate this idea:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => handleRating(star)}
                className="transition-transform hover:scale-110"
              >
                <Star
                  className={cn(
                    "w-5 h-5 transition-colors",
                    star <= rating 
                      ? "fill-accent text-accent" 
                      : "text-muted-foreground/30"
                  )}
                />
              </button>
            ))}
          </div>
          
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={copyToClipboard}
              className="gap-2"
            >
              <Copy className="w-4 h-4" />
              Copy
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2">
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={shareToTwitter}>
                  <Twitter className="w-4 h-4 mr-2" />
                  Share on Twitter
                </DropdownMenuItem>
                <DropdownMenuItem onClick={shareToLinkedIn}>
                  <Linkedin className="w-4 h-4 mr-2" />
                  Share on LinkedIn
                </DropdownMenuItem>
                <DropdownMenuItem onClick={copyShareLink}>
                  <Link className="w-4 h-4 mr-2" />
                  Copy Link
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button
              variant="default"
              size="sm"
              onClick={onRegenerate}
              className="gap-2 gradient-bg border-0 hover:opacity-90"
            >
              <RefreshCw className="w-4 h-4" />
              New Idea
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
