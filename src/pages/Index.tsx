import { useState } from "react";
import { Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CategoryCard } from "@/components/CategoryCard";
import { FilterPanel } from "@/components/FilterPanel";
import { IdeaDisplay } from "@/components/IdeaDisplay";
import { IdeaHistory } from "@/components/IdeaHistory";
import { useIdeaGenerator } from "@/hooks/useIdeaGenerator";
import { categories } from "@/lib/ideaData";
import FloatingLines from "@/components/FloatingLines";

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [topic, setTopic] = useState<string>("");
  const [skillLevel, setSkillLevel] = useState<string>("");
  const [mood, setMood] = useState<string>("");
  const [ideaType, setIdeaType] = useState<string>("");
  
  const { idea, isLoading, history, generateIdea, clearHistory } = useIdeaGenerator();

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setTopic("");
  };

  const handleGenerate = () => {
    generateIdea({
      category: selectedCategory,
      topic,
      skillLevel,
      mood,
      ideaType,
    });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* FloatingLines Background */}
      <div className="fixed inset-0 z-0">
        <FloatingLines
          linesGradient={['#FF79C6', '#BD93F9', '#8BE9FD']}
          enabledWaves={['top', 'middle', 'bottom']}
          lineCount={[6, 6, 6]}
          animationSpeed={0.4}
          interactive={true}
          bendRadius={5.0}
          bendStrength={-0.5}
          mouseDamping={0.05}
          parallax={true}
          parallaxStrength={0.3}
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 md:py-16">
        {/* Header */}
        <header className="text-center mb-10 md:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/30 text-primary mb-4 backdrop-blur-md border border-primary/40 shadow-lg">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">AI-Powered Creativity</span>
          </div>
          
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mb-3" style={{ textShadow: '0 2px 20px rgba(0,0,0,0.8), 0 4px 40px rgba(0,0,0,0.5)' }}>
            <span className="gradient-text">Random Idea</span>
            <br />
            <span className="text-foreground">Generator</span>
          </h1>
          
          <p className="text-base md:text-lg text-foreground/90 max-w-xl mx-auto font-medium" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.7), 0 1px 3px rgba(0,0,0,0.5)' }}>
            Spark your creativity with AI-generated ideas tailored to your mood, 
            skill level, and interests.
          </p>
        </header>

        {/* Main content */}
        <main className="max-w-5xl mx-auto space-y-8">
          {/* Category selection */}
          <section>
            <h2 className="font-display font-semibold text-lg mb-4 text-center">
              <span className="bg-card/80 backdrop-blur-md px-4 py-2 rounded-full text-foreground border border-border/30">
                1. Choose a Category
              </span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {categories.map((category) => (
                <CategoryCard
                  key={category.id}
                  title={category.title}
                  description={category.description}
                  icon={category.icon}
                  color={category.color}
                  isSelected={selectedCategory === category.id}
                  onClick={() => handleCategorySelect(category.id)}
                />
              ))}
            </div>
          </section>

          {/* Filters */}
          {selectedCategory && (
            <section className="glass-card rounded-2xl p-6">
              <h2 className="font-display font-semibold text-lg mb-4 text-foreground">
                2. Customize Your Idea
              </h2>
              <FilterPanel
                category={selectedCategory}
                topic={topic}
                skillLevel={skillLevel}
                mood={mood}
                ideaType={ideaType}
                onTopicChange={setTopic}
                onSkillLevelChange={setSkillLevel}
                onMoodChange={setMood}
                onIdeaTypeChange={setIdeaType}
              />
            </section>
          )}

          {/* Generate button */}
          <section className="text-center">
            <Button
              size="lg"
              onClick={handleGenerate}
              disabled={!selectedCategory || isLoading}
              className="gradient-bg border-0 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-xl hover:opacity-90 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 glow-effect"
            >
              <Wand2 className="w-5 h-5 mr-2" />
              Generate Idea
            </Button>
          </section>

          {/* Idea display */}
          <section>
            <IdeaDisplay
              idea={idea}
              isLoading={isLoading}
              onRegenerate={handleGenerate}
            />
          </section>

          {/* History */}
          <section>
            <IdeaHistory history={history} onClear={clearHistory} />
          </section>
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 text-sm text-muted-foreground">
          <p>Powered by AI • Infinite creativity awaits</p>
        </footer>
      </div>
    </div>
  );
};

export default Index;
