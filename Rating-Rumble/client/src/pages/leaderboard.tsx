import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Trophy, Star, Sparkles, Eye, Smile, Brain, Heart, Medal, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useQuery } from "@tanstack/react-query";
import { type PersonWithRatings, type RatingCategory, PERSONS } from "@shared/schema";

function getInitials(name: string): string {
  const parts = name.split(" ");
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
}

function getGradient(id: number, isVip: boolean): string {
  const gradients = [
    "from-rose-400 to-pink-500",
    "from-violet-400 to-purple-500",
    "from-blue-400 to-indigo-500",
    "from-emerald-400 to-teal-500",
    "from-amber-400 to-orange-500",
    "from-cyan-400 to-blue-500",
    "from-fuchsia-400 to-pink-500",
    "from-lime-400 to-green-500",
  ];
  if (isVip) {
    return "from-yellow-400 via-amber-500 to-orange-500";
  }
  return gradients[id % gradients.length];
}

function getCategoryIcon(category: RatingCategory) {
  switch (category) {
    case "appearance": return Eye;
    case "humor": return Smile;
    case "intelligence": return Brain;
    case "personality": return Heart;
    default: return Trophy;
  }
}

function getCategoryLabel(category: RatingCategory): string {
  switch (category) {
    case "appearance": return "Apparence";
    case "humor": return "Humour";
    case "intelligence": return "Intelligence";
    case "personality": return "Personnalité";
    default: return "Général";
  }
}

function getRankIcon(rank: number) {
  if (rank === 1) return <Crown className="h-5 w-5 text-yellow-500 fill-yellow-500" />;
  if (rank === 2) return <Medal className="h-5 w-5 text-gray-400" />;
  if (rank === 3) return <Medal className="h-5 w-5 text-amber-600" />;
  return null;
}

export default function Leaderboard() {
  const [, navigate] = useLocation();
  const [activeCategory, setActiveCategory] = useState<RatingCategory>("overall");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const { data: leaderboard = [], isLoading, isError } = useQuery<PersonWithRatings[]>({
    queryKey: ["/api/leaderboard"],
  });

  const sortedLeaderboard = [...leaderboard].sort((a, b) => {
    if (activeCategory === "overall") return b.overallScore - a.overallScore;
    if (activeCategory === "appearance") return b.averageAppearance - a.averageAppearance;
    if (activeCategory === "humor") return b.averageHumor - a.averageHumor;
    if (activeCategory === "intelligence") return b.averageIntelligence - a.averageIntelligence;
    return b.averagePersonality - a.averagePersonality;
  });

  const getScore = (person: PersonWithRatings): number => {
    if (activeCategory === "overall") return person.overallScore;
    if (activeCategory === "appearance") return person.averageAppearance;
    if (activeCategory === "humor") return person.averageHumor;
    if (activeCategory === "intelligence") return person.averageIntelligence;
    return person.averagePersonality;
  };

  const CategoryIcon = getCategoryIcon(activeCategory);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="h-16 border-b flex items-center gap-4 px-4 sticky top-0 z-50 bg-background">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/")}
          data-testid="button-back"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold font-[Poppins] flex items-center gap-2">
          <Trophy className="h-5 w-5 text-primary" />
          Classement
        </h1>
      </header>

      <div className="p-4 border-b bg-muted/30 sticky top-16 z-40">
        <ScrollArea className="w-full">
          <Tabs value={activeCategory} onValueChange={(v) => setActiveCategory(v as RatingCategory)}>
            <TabsList className="w-full justify-start gap-1 bg-transparent">
              <TabsTrigger 
                value="overall" 
                className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-testid="tab-overall"
              >
                <Trophy className="h-4 w-4 mr-1" />
                Général
              </TabsTrigger>
              <TabsTrigger 
                value="appearance"
                className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-testid="tab-appearance"
              >
                <Eye className="h-4 w-4 mr-1" />
                Apparence
              </TabsTrigger>
              <TabsTrigger 
                value="humor"
                className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-testid="tab-humor"
              >
                <Smile className="h-4 w-4 mr-1" />
                Humour
              </TabsTrigger>
              <TabsTrigger 
                value="intelligence"
                className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-testid="tab-intelligence"
              >
                <Brain className="h-4 w-4 mr-1" />
                Intelligence
              </TabsTrigger>
              <TabsTrigger 
                value="personality"
                className="rounded-full data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                data-testid="tab-personality"
              >
                <Heart className="h-4 w-4 mr-1" />
                Personnalité
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </ScrollArea>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-4 max-w-4xl mx-auto">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(5)].map((_, i) => (
                <Card key={i} className="p-4 animate-pulse">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-muted" />
                    <div className="w-12 h-12 rounded-full bg-muted" />
                    <div className="flex-1 space-y-2">
                      <div className="h-4 w-32 bg-muted rounded" />
                      <div className="h-2 w-full bg-muted rounded" />
                    </div>
                    <div className="h-8 w-12 bg-muted rounded" />
                  </div>
                </Card>
              ))}
            </div>
          ) : isError ? (
            <Card className="p-8 text-center">
              <Sparkles className="h-12 w-12 mx-auto mb-4 text-destructive" />
              <h3 className="text-lg font-semibold font-[Poppins] mb-2">Erreur de chargement</h3>
              <p className="text-muted-foreground mb-4">
                Impossible de charger le classement. Veuillez réessayer.
              </p>
              <Button onClick={() => window.location.reload()} className="rounded-full" data-testid="button-retry">
                Réessayer
              </Button>
            </Card>
          ) : sortedLeaderboard.length === 0 ? (
            <Card className="p-8 text-center">
              <Sparkles className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-lg font-semibold font-[Poppins] mb-2">Aucune note pour l'instant</h3>
              <p className="text-muted-foreground mb-4">
                Commencez à noter des personnes pour voir le classement.
              </p>
              <Button onClick={() => navigate("/")} className="rounded-full" data-testid="button-start-rating">
                Commencer à noter
              </Button>
            </Card>
          ) : (
            <>
              {sortedLeaderboard.slice(0, 3).length > 0 && (
                <div className="grid grid-cols-3 gap-2 mb-6">
                  {sortedLeaderboard.slice(0, 3).map((person, index) => {
                    const rank = index + 1;
                    const score = getScore(person);
                    const originalPerson = PERSONS.find(p => p.id === person.id);
                    const isVip = originalPerson?.isVip || false;
                    
                    return (
                      <Card 
                        key={person.id}
                        className={`p-4 text-center ${rank === 1 ? 'ring-2 ring-yellow-400' : ''}`}
                        data-testid={`card-podium-${person.id}`}
                      >
                        <div className="flex justify-center mb-2">
                          {getRankIcon(rank)}
                        </div>
                        <div 
                          className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${getGradient(person.id, isVip)} flex items-center justify-center mb-2`}
                        >
                          <span className="text-xl font-bold text-white font-[Poppins]">
                            {getInitials(person.name)}
                          </span>
                        </div>
                        <h4 className="font-semibold font-[Poppins] text-sm truncate" title={person.name}>
                          {person.name.split(" ")[0]}
                        </h4>
                        {isVip && (
                          <Badge variant="secondary" className="text-xs mt-1">
                            <Star className="h-3 w-3 mr-1" />
                            VIP
                          </Badge>
                        )}
                        <div className="text-2xl font-bold text-primary mt-2" data-testid={`score-podium-${person.id}`}>
                          {score.toFixed(1)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {person.totalRatings} vote{person.totalRatings > 1 ? 's' : ''}
                        </div>
                      </Card>
                    );
                  })}
                </div>
              )}

              <div className="space-y-2">
                {sortedLeaderboard.map((person, index) => {
                  const rank = index + 1;
                  const score = getScore(person);
                  const originalPerson = PERSONS.find(p => p.id === person.id);
                  const isVip = originalPerson?.isVip || false;
                  const isExpanded = expandedId === person.id;
                  
                  return (
                    <Collapsible 
                      key={person.id}
                      open={isExpanded}
                      onOpenChange={(open) => setExpandedId(open ? person.id : null)}
                    >
                      <Card 
                        className="overflow-hidden"
                        data-testid={`card-rank-${person.id}`}
                      >
                        <CollapsibleTrigger className="w-full">
                          <div className="p-4 flex items-center gap-4 hover-elevate">
                            <div className="w-8 text-center font-bold text-lg">
                              {rank <= 3 ? getRankIcon(rank) : <span className="text-muted-foreground">#{rank}</span>}
                            </div>
                            <div 
                              className={`w-12 h-12 rounded-full bg-gradient-to-br ${getGradient(person.id, isVip)} flex items-center justify-center flex-shrink-0`}
                            >
                              <span className="text-lg font-bold text-white font-[Poppins]">
                                {getInitials(person.name)}
                              </span>
                            </div>
                            <div className="flex-1 text-left min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-semibold font-[Poppins] truncate">
                                  {person.name}
                                </span>
                                {isVip && (
                                  <Badge variant="secondary" className="text-xs flex-shrink-0">
                                    <Star className="h-3 w-3 mr-1" />
                                    VIP
                                  </Badge>
                                )}
                              </div>
                              <div className="mt-1">
                                <Progress value={score * 10} className="h-1.5" />
                              </div>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <div className="text-2xl font-bold text-primary" data-testid={`score-${person.id}`}>
                                {score.toFixed(1)}
                              </div>
                              <div className="text-xs text-muted-foreground">
                                {person.totalRatings} vote{person.totalRatings > 1 ? 's' : ''}
                              </div>
                            </div>
                          </div>
                        </CollapsibleTrigger>
                        
                        <CollapsibleContent>
                          <div className="px-4 pb-4 pt-2 border-t bg-muted/20">
                            <div className="grid grid-cols-2 gap-4 mb-4">
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Eye className="h-3 w-3" />
                                  Apparence
                                </span>
                                <span className="font-semibold">{person.averageAppearance.toFixed(1)}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Smile className="h-3 w-3" />
                                  Humour
                                </span>
                                <span className="font-semibold">{person.averageHumor.toFixed(1)}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Brain className="h-3 w-3" />
                                  Intelligence
                                </span>
                                <span className="font-semibold">{person.averageIntelligence.toFixed(1)}</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground flex items-center gap-1">
                                  <Heart className="h-3 w-3" />
                                  Personnalité
                                </span>
                                <span className="font-semibold">{person.averagePersonality.toFixed(1)}</span>
                              </div>
                            </div>
                            
                            {person.comments.length > 0 && (
                              <div className="space-y-2">
                                <h5 className="text-sm font-medium text-muted-foreground">Commentaires</h5>
                                {person.comments.slice(0, 3).map((c, i) => (
                                  <p key={i} className="text-sm italic bg-muted/50 rounded-md p-2">
                                    "{c.comment}"
                                  </p>
                                ))}
                                {person.comments.length > 3 && (
                                  <p className="text-xs text-muted-foreground">
                                    +{person.comments.length - 3} autres commentaires
                                  </p>
                                )}
                              </div>
                            )}
                          </div>
                        </CollapsibleContent>
                      </Card>
                    </Collapsible>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
