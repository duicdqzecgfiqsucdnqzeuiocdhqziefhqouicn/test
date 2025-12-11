import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence, PanInfo } from "framer-motion";
import { Heart, X, BarChart3, Star, Sparkles, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { PERSONS, type Person, type InsertRating } from "@shared/schema";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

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

interface RatingState {
  appearance: number;
  humor: number;
  intelligence: number;
  personality: number;
  comment: string;
}

export default function Home() {
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showRating, setShowRating] = useState(false);
  const [exitDirection, setExitDirection] = useState<"left" | "right" | null>(null);
  const [ratings, setRatings] = useState<RatingState>({
    appearance: 5,
    humor: 5,
    intelligence: 5,
    personality: 5,
    comment: "",
  });

  const currentPerson = PERSONS[currentIndex];
  const progress = ((currentIndex) / PERSONS.length) * 100;

  const submitRatingMutation = useMutation({
    mutationFn: async (data: InsertRating) => {
      const response = await apiRequest("POST", "/api/ratings", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/leaderboard"] });
      toast({
        title: "Note enregistrée",
        description: `Votre note pour ${currentPerson.name} a été sauvegardée.`,
      });
      goToNext();
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible d'enregistrer la note.",
        variant: "destructive",
      });
    },
  });

  const handleSubmitRating = () => {
    submitRatingMutation.mutate({
      personId: currentPerson.id,
      appearance: ratings.appearance,
      humor: ratings.humor,
      intelligence: ratings.intelligence,
      personality: ratings.personality,
      comment: ratings.comment,
    });
    setShowRating(false);
    setRatings({
      appearance: 5,
      humor: 5,
      intelligence: 5,
      personality: 5,
      comment: "",
    });
  };

  const goToNext = () => {
    setCurrentIndex((prev) => prev + 1);
  };

  const handleSkip = () => {
    setExitDirection("left");
    setTimeout(() => {
      setExitDirection(null);
      goToNext();
    }, 300);
  };

  const handleRate = () => {
    setShowRating(true);
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x > 100) {
      handleRate();
    } else if (info.offset.x < -100) {
      handleSkip();
    }
  };

  const isComplete = currentIndex >= PERSONS.length;

  if (isComplete) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <header className="h-16 border-b flex items-center justify-between gap-4 px-4 sticky top-0 z-50 bg-background">
          <h1 className="text-xl font-bold font-[Poppins]">RateMyClass</h1>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/leaderboard")}
            data-testid="button-leaderboard"
          >
            <BarChart3 className="h-5 w-5" />
          </Button>
        </header>
        
        <div className="flex-1 flex flex-col items-center justify-center p-6 gap-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-pink-500 flex items-center justify-center">
            <Sparkles className="h-10 w-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold font-[Poppins] text-center">
            Toutes les personnes ont été notées !
          </h2>
          <p className="text-muted-foreground text-center max-w-md">
            Vous avez parcouru toutes les personnes. Consultez le classement pour voir les résultats.
          </p>
          <Button
            onClick={() => navigate("/leaderboard")}
            className="rounded-full px-8"
            data-testid="button-view-leaderboard"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Voir le classement
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="h-16 border-b flex items-center justify-between gap-4 px-4 sticky top-0 z-50 bg-background">
        <h1 className="text-xl font-bold font-[Poppins]">RateMyClass</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/leaderboard")}
          data-testid="button-leaderboard"
        >
          <BarChart3 className="h-5 w-5" />
        </Button>
      </header>

      <div className="flex-1 flex flex-col items-center justify-center p-4 gap-6">
        <AnimatePresence mode="wait">
          {!showRating ? (
            <motion.div
              key={currentPerson.id}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ 
                x: exitDirection === "left" ? -300 : exitDirection === "right" ? 300 : 0,
                opacity: 0,
                transition: { duration: 0.3 }
              }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.8}
              onDragEnd={handleDragEnd}
              className="w-full max-w-sm cursor-grab active:cursor-grabbing"
            >
              <Card className="overflow-visible relative">
                {currentPerson.isVip && (
                  <Badge 
                    className="absolute -top-2 -right-2 z-10 bg-gradient-to-r from-yellow-400 to-amber-500 text-white border-0 px-3 py-1"
                    data-testid={`badge-vip-${currentPerson.id}`}
                  >
                    <Star className="h-3 w-3 mr-1 fill-current" />
                    VIP
                  </Badge>
                )}
                
                <div 
                  className={`h-72 rounded-t-lg bg-gradient-to-br ${getGradient(currentPerson.id, currentPerson.isVip)} flex items-center justify-center`}
                >
                  <span className="text-6xl font-bold text-white/90 font-[Poppins]">
                    {getInitials(currentPerson.name)}
                  </span>
                </div>
                
                <div className="p-6">
                  <h2 
                    className="text-2xl font-bold font-[Poppins] text-center"
                    data-testid={`text-name-${currentPerson.id}`}
                  >
                    {currentPerson.name}
                  </h2>
                  <p className="text-muted-foreground text-center mt-2 text-sm">
                    Glissez pour noter ou passer
                  </p>
                </div>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="rating-form"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: -20 }}
              className="w-full max-w-sm"
            >
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div 
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${getGradient(currentPerson.id, currentPerson.isVip)} flex items-center justify-center`}
                  >
                    <span className="text-lg font-bold text-white font-[Poppins]">
                      {getInitials(currentPerson.name)}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold font-[Poppins]">{currentPerson.name}</h3>
                    {currentPerson.isVip && (
                      <Badge variant="secondary" className="text-xs">
                        <Star className="h-3 w-3 mr-1" />
                        VIP
                      </Badge>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                        Apparence
                      </label>
                      <span className="text-2xl font-bold text-primary" data-testid="value-appearance">
                        {ratings.appearance}
                      </span>
                    </div>
                    <Slider
                      value={[ratings.appearance]}
                      onValueChange={(v) => setRatings({ ...ratings, appearance: v[0] })}
                      min={1}
                      max={10}
                      step={1}
                      className="w-full"
                      data-testid="slider-appearance"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                        Humour
                      </label>
                      <span className="text-2xl font-bold text-primary" data-testid="value-humor">
                        {ratings.humor}
                      </span>
                    </div>
                    <Slider
                      value={[ratings.humor]}
                      onValueChange={(v) => setRatings({ ...ratings, humor: v[0] })}
                      min={1}
                      max={10}
                      step={1}
                      className="w-full"
                      data-testid="slider-humor"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                        Intelligence
                      </label>
                      <span className="text-2xl font-bold text-primary" data-testid="value-intelligence">
                        {ratings.intelligence}
                      </span>
                    </div>
                    <Slider
                      value={[ratings.intelligence]}
                      onValueChange={(v) => setRatings({ ...ratings, intelligence: v[0] })}
                      min={1}
                      max={10}
                      step={1}
                      className="w-full"
                      data-testid="slider-intelligence"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                        Personnalité
                      </label>
                      <span className="text-2xl font-bold text-primary" data-testid="value-personality">
                        {ratings.personality}
                      </span>
                    </div>
                    <Slider
                      value={[ratings.personality]}
                      onValueChange={(v) => setRatings({ ...ratings, personality: v[0] })}
                      min={1}
                      max={10}
                      step={1}
                      className="w-full"
                      data-testid="slider-personality"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium uppercase tracking-wide text-muted-foreground">
                      Commentaire (optionnel)
                    </label>
                    <Textarea
                      value={ratings.comment}
                      onChange={(e) => setRatings({ ...ratings, comment: e.target.value })}
                      placeholder="Ajoutez un commentaire..."
                      className="min-h-20 resize-none"
                      data-testid="input-comment"
                    />
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      onClick={() => setShowRating(false)}
                      className="flex-1 rounded-full"
                      data-testid="button-cancel-rating"
                    >
                      Annuler
                    </Button>
                    <Button
                      onClick={handleSubmitRating}
                      disabled={submitRatingMutation.isPending}
                      className="flex-1 rounded-full"
                      data-testid="button-submit-rating"
                    >
                      {submitRatingMutation.isPending ? (
                        "Envoi..."
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Envoyer
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {!showRating && (
          <div className="flex items-center justify-center gap-8">
            <Button
              variant="outline"
              size="icon"
              className="w-16 h-16 rounded-full border-2"
              onClick={handleSkip}
              data-testid="button-skip"
            >
              <X className="h-8 w-8 text-muted-foreground" />
            </Button>
            <Button
              size="icon"
              className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-pink-500 border-0"
              onClick={handleRate}
              data-testid="button-rate"
            >
              <Heart className="h-8 w-8 text-white fill-white" />
            </Button>
          </div>
        )}

        <div className="w-full max-w-sm space-y-2">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Personne {currentIndex + 1} sur {PERSONS.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-bar" />
        </div>
      </div>
    </div>
  );
}
