import { useState, useEffect } from 'react';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { 
  Dumbbell, 
  Play, 
  Clock, 
  Flame,
  Star,
  CheckCircle2,
  ArrowLeft,
  ChevronRight
} from "lucide-react";

interface Category {
  id: string;
  name: string;
  icon: string | null;
  description: string | null;
}

interface Exercise {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  duration_minutes: number | null;
  calories: number | null;
  difficulty: string | null;
  instructions: string[] | null;
}

const difficultyLabels: Record<string, string> = {
  easy: 'Лёгкий',
  medium: 'Средний',
  hard: 'Сложный'
};

const difficultyColors: Record<string, string> = {
  easy: 'bg-health-activity/10 text-health-activity',
  medium: 'bg-health-mood/10 text-health-mood',
  hard: 'bg-health-medicine/10 text-health-medicine'
};

const Exercises = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [categories, setCategories] = useState<Category[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isExerciseRunning, setIsExerciseRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const fetchData = async () => {
    const [catsRes, exsRes] = await Promise.all([
      supabase.from('exercise_categories').select('*').order('name'),
      supabase.from('exercises').select('*').order('name')
    ]);

    if (catsRes.data) setCategories(catsRes.data);
    if (exsRes.data) {
      // Parse instructions from JSON
      const parsedExercises = exsRes.data.map(ex => ({
        ...ex,
        instructions: ex.instructions as string[] | null
      }));
      setExercises(parsedExercises);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCompleteExercise = async () => {
    if (!user || !selectedExercise) return;

    const { error } = await supabase.from('exercise_logs').insert([{
      user_id: user.id,
      exercise_id: selectedExercise.id,
      duration_minutes: selectedExercise.duration_minutes,
      calories_burned: selectedExercise.calories
    }]);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: '🎉 Отлично!', description: 'Упражнение завершено!' });
    }

    setIsExerciseRunning(false);
    setCurrentStep(0);
    setSelectedExercise(null);
  };

  const filteredExercises = selectedCategory 
    ? exercises.filter(e => e.category_id === selectedCategory.id)
    : [];

  if (loading) {
    return (
      <PageLayout title="Упражнения">
        <div className="flex justify-center h-64 items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"/>
        </div>
      </PageLayout>
    );
  }

  // Exercise in progress
  if (isExerciseRunning && selectedExercise) {
    const instructions = selectedExercise.instructions || [];
    const progress = instructions.length > 0 ? ((currentStep + 1) / instructions.length) * 100 : 100;

    return (
      <PageLayout title={selectedExercise.name}>
        <div className="space-y-6">
          <div className="text-center py-8">
            <div className="w-24 h-24 mx-auto rounded-full bg-health-exercise/10 flex items-center justify-center mb-4">
              <Dumbbell className="w-12 h-12 text-health-exercise" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">{selectedExercise.name}</h2>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <span><Clock className="w-4 h-4 inline mr-1" />{selectedExercise.duration_minutes} мин</span>
              <span><Flame className="w-4 h-4 inline mr-1" />{selectedExercise.calories} ккал</span>
            </div>
          </div>

          <Card className="p-6">
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Прогресс</span>
                <span className="font-medium">{currentStep + 1}/{instructions.length}</span>
              </div>
              <Progress value={progress} className="h-2 [&>div]:bg-health-exercise" />
            </div>

            {instructions.length > 0 && (
              <div className="text-center py-6">
                <p className="text-lg font-medium text-foreground mb-6">
                  {instructions[currentStep]}
                </p>
              </div>
            )}

            <div className="flex gap-3">
              {currentStep > 0 && (
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                >
                  Назад
                </Button>
              )}
              {currentStep < instructions.length - 1 ? (
                <Button 
                  className="flex-1 bg-health-exercise hover:bg-health-exercise/90"
                  onClick={() => setCurrentStep(prev => prev + 1)}
                >
                  Далее
                </Button>
              ) : (
                <Button 
                  className="flex-1 bg-health-activity hover:bg-health-activity/90"
                  onClick={handleCompleteExercise}
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Завершить
                </Button>
              )}
            </div>
          </Card>

          <Button 
            variant="ghost" 
            className="w-full"
            onClick={() => {
              setIsExerciseRunning(false);
              setCurrentStep(0);
            }}
          >
            Отменить
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Exercise detail
  if (selectedExercise) {
    return (
      <PageLayout title="Упражнение">
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setSelectedExercise(null)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад
          </Button>

          <Card className="p-6">
            <div className="text-center mb-6">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-health-exercise/10 flex items-center justify-center mb-4">
                <Dumbbell className="w-10 h-10 text-health-exercise" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">{selectedExercise.name}</h2>
              <p className="text-sm text-muted-foreground">{selectedExercise.description}</p>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-secondary rounded-xl">
                <Clock className="w-5 h-5 mx-auto text-muted-foreground mb-1" />
                <p className="text-sm font-medium">{selectedExercise.duration_minutes} мин</p>
              </div>
              <div className="text-center p-3 bg-secondary rounded-xl">
                <Flame className="w-5 h-5 mx-auto text-muted-foreground mb-1" />
                <p className="text-sm font-medium">{selectedExercise.calories} ккал</p>
              </div>
              <div className="text-center p-3 bg-secondary rounded-xl">
                <Star className="w-5 h-5 mx-auto text-muted-foreground mb-1" />
                <p className="text-sm font-medium">{difficultyLabels[selectedExercise.difficulty || 'easy']}</p>
              </div>
            </div>

            {selectedExercise.instructions && selectedExercise.instructions.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-foreground mb-3">Инструкции</h3>
                <ol className="space-y-2">
                  {selectedExercise.instructions.map((instruction, idx) => (
                    <li key={idx} className="flex gap-3 text-sm">
                      <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 text-xs font-medium">
                        {idx + 1}
                      </span>
                      <span className="text-foreground">{instruction}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            <Button 
              className="w-full bg-health-exercise hover:bg-health-exercise/90" 
              size="lg"
              onClick={() => setIsExerciseRunning(true)}
            >
              <Play className="w-4 h-4 mr-2" />
              Начать упражнение
            </Button>
          </Card>
        </div>
      </PageLayout>
    );
  }

  // Category exercises list
  if (selectedCategory) {
    return (
      <PageLayout title={selectedCategory.name}>
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setSelectedCategory(null)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад
          </Button>

          <div className="flex items-center gap-3">
            <span className="text-3xl">{selectedCategory.icon}</span>
            <div>
              <h2 className="text-xl font-bold text-foreground">{selectedCategory.name}</h2>
              <p className="text-sm text-muted-foreground">{selectedCategory.description}</p>
            </div>
          </div>

          <div className="space-y-3">
            {filteredExercises.length === 0 ? (
              <Card className="p-6 text-center">
                <p className="text-muted-foreground">Нет упражнений в этой категории</p>
              </Card>
            ) : (
              filteredExercises.map((exercise) => (
                <Card 
                  key={exercise.id} 
                  className="p-4 cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => setSelectedExercise(exercise)}
                >
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-xl bg-health-exercise/10 flex items-center justify-center flex-shrink-0">
                      <Dumbbell className="w-7 h-7 text-health-exercise/60" />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-medium text-foreground text-sm">{exercise.name}</h4>
                        <Badge className={difficultyColors[exercise.difficulty || 'easy']}>
                          {difficultyLabels[exercise.difficulty || 'easy']}
                        </Badge>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mb-2 line-clamp-1">
                        {exercise.description}
                      </p>
                      
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span><Clock className="w-3 h-3 inline mr-1" />{exercise.duration_minutes} мин</span>
                        <span><Flame className="w-3 h-3 inline mr-1" />{exercise.calories} ккал</span>
                      </div>
                    </div>
                    
                    <ChevronRight className="w-5 h-5 text-muted-foreground self-center" />
                  </div>
                </Card>
              ))
            )}
          </div>
        </div>
      </PageLayout>
    );
  }

  // Categories list
  return (
    <PageLayout title="Упражнения">
      <div className="space-y-6">
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Категории</h3>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat) => {
              const catExercises = exercises.filter(e => e.category_id === cat.id);
              return (
                <Card 
                  key={cat.id} 
                  className="p-4 cursor-pointer hover:border-primary/50 transition-colors"
                  onClick={() => setSelectedCategory(cat)}
                >
                  <span className="text-3xl mb-2 block">{cat.icon}</span>
                  <p className="font-medium text-foreground text-sm">{cat.name}</p>
                  <p className="text-xs text-muted-foreground">{catExercises.length} упражнений</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Access */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Популярные упражнения</h3>
          <div className="space-y-3">
            {exercises.slice(0, 5).map((exercise) => (
              <Card 
                key={exercise.id} 
                className="p-4 cursor-pointer hover:border-primary/50 transition-colors"
                onClick={() => setSelectedExercise(exercise)}
              >
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-health-exercise/10 flex items-center justify-center flex-shrink-0">
                    <Dumbbell className="w-6 h-6 text-health-exercise/60" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground text-sm mb-1">{exercise.name}</h4>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span>{exercise.duration_minutes} мин</span>
                      <span>·</span>
                      <span>{exercise.calories} ккал</span>
                      <span>·</span>
                      <span>{difficultyLabels[exercise.difficulty || 'easy']}</span>
                    </div>
                  </div>
                  
                  <Button size="sm" variant="outline" onClick={(e) => {
                    e.stopPropagation();
                    setSelectedExercise(exercise);
                  }}>
                    <Play className="w-3 h-3" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
};

export default Exercises;
