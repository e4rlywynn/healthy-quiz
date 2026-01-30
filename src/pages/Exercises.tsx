import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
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
  ChevronRight,
  Zap,
  Target,
  TrendingUp,
  Heart,
  Crown,
  Lock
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
  easy: 'bg-health-activity/10 text-health-activity border-health-activity/30',
  medium: 'bg-health-mood/10 text-health-mood border-health-mood/30',
  hard: 'bg-health-medicine/10 text-health-medicine border-health-medicine/30'
};

// Exercise illustrations based on exercise name
const exerciseIllustrations: Record<string, string> = {
  'Мостик': '🌉',
  'Супермен': '🦸',
  'Планка': '🏋️',
  'Кошка-корова': '🐱',
  'Скручивание сидя': '🔄',
  'Бег на месте': '🏃',
  'Прыжки Джека': '⭐',
  'Берпи': '💥',
  'Приседания': '🦵',
  'Отжимания': '💪',
  'Выпады': '🚶',
  'Поза воина': '⚔️',
  'Поза дерева': '🌳',
  'Наклоны головы': '🙆',
  'Вращение плечами': '🔃'
};

const Exercises = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [categories, setCategories] = useState<Category[]>([]);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);
  const [isExerciseRunning, setIsExerciseRunning] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [stepAnimation, setStepAnimation] = useState(false);
  const [hasSubscription, setHasSubscription] = useState(false);

  const fetchData = async () => {
    const [catsRes, exsRes] = await Promise.all([
      supabase.from('exercise_categories').select('*').order('name'),
      supabase.from('exercises').select('*').order('name')
    ]);

    if (catsRes.data) setCategories(catsRes.data);
    if (exsRes.data) {
      const parsedExercises = exsRes.data.map(ex => ({
        ...ex,
        instructions: ex.instructions as string[] | null
      }));
      setExercises(parsedExercises);
    }
    setLoading(false);
  };

  const checkSubscription = async () => {
    if (!user) {
      setHasSubscription(false);
      return;
    }
    
    const { data } = await supabase
      .from('subscriptions')
      .select('*')
      .eq('user_id', user.id)
      .eq('status', 'active')
      .gt('expires_at', new Date().toISOString())
      .maybeSingle();
    
    setHasSubscription(!!data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    checkSubscription();
  }, [user]);

  const handleStartExercise = () => {
    if (!user) {
      toast({ title: 'Ошибка', description: 'Войдите в систему для начала тренировки', variant: 'destructive' });
      return;
    }

    if (!hasSubscription) {
      navigate('/paywall');
      return;
    }

    setIsExerciseRunning(true);
  };

  const handleStepChange = (direction: 'next' | 'prev') => {
    setStepAnimation(true);
    setTimeout(() => {
      if (direction === 'next') {
        setCurrentStep(prev => prev + 1);
      } else {
        setCurrentStep(prev => prev - 1);
      }
      setStepAnimation(false);
    }, 150);
  };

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
      toast({ title: '🎉 Отлично!', description: `Вы сожгли ${selectedExercise.calories} ккал!` });
    }

    setIsExerciseRunning(false);
    setCurrentStep(0);
    setSelectedExercise(null);
  };

  const getExerciseIcon = (name: string) => exerciseIllustrations[name] || '🏋️';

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
        <div className="space-y-6 animate-fade-in">
          {/* Hero section with animation */}
          <div className="text-center py-8 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-health-exercise/5 to-transparent rounded-3xl" />
            <div className="relative">
              <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-health-exercise/20 to-health-exercise/5 flex items-center justify-center mb-4 animate-pulse">
                <span className="text-5xl">{getExerciseIcon(selectedExercise.name)}</span>
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">{selectedExercise.name}</h2>
              <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1 bg-secondary/50 px-3 py-1 rounded-full">
                  <Clock className="w-4 h-4" />{selectedExercise.duration_minutes} мин
                </span>
                <span className="flex items-center gap-1 bg-health-medicine/10 text-health-medicine px-3 py-1 rounded-full">
                  <Flame className="w-4 h-4" />{selectedExercise.calories} ккал
                </span>
              </div>
            </div>
          </div>

          <Card className="p-6 border-2 border-health-exercise/20">
            {/* Progress bar */}
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Шаг {currentStep + 1} из {instructions.length}</span>
                <span className="font-medium text-health-exercise">{Math.round(progress)}%</span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-health-exercise to-health-activity rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Step indicator dots */}
            <div className="flex justify-center gap-2 mb-6">
              {instructions.map((_, idx) => (
                <div 
                  key={idx}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentStep 
                      ? 'bg-health-exercise w-6' 
                      : idx < currentStep 
                        ? 'bg-health-activity' 
                        : 'bg-secondary'
                  }`}
                />
              ))}
            </div>

            {/* Instruction content with animation */}
            {instructions.length > 0 && (
              <div className={`text-center py-6 px-4 transition-all duration-300 ${stepAnimation ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
                <div className="bg-gradient-to-br from-primary/5 to-secondary/30 rounded-2xl p-6 mb-4">
                  <p className="text-lg font-medium text-foreground leading-relaxed">
                    {instructions[currentStep]}
                  </p>
                </div>
                
                {/* Visual tip based on instruction */}
                <div className="flex justify-center gap-2 text-xs text-muted-foreground">
                  {instructions[currentStep].includes('сек') && (
                    <span className="flex items-center gap-1 bg-health-activity/10 text-health-activity px-2 py-1 rounded-full">
                      <Clock className="w-3 h-3" /> Удержание
                    </span>
                  )}
                  {instructions[currentStep].includes('раз') && (
                    <span className="flex items-center gap-1 bg-health-exercise/10 text-health-exercise px-2 py-1 rounded-full">
                      <TrendingUp className="w-3 h-3" /> Повторения
                    </span>
                  )}
                  {instructions[currentStep].includes('Совет') && (
                    <span className="flex items-center gap-1 bg-health-mood/10 text-health-mood px-2 py-1 rounded-full">
                      <Zap className="w-3 h-3" /> Совет
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Navigation buttons */}
            <div className="flex gap-3">
              {currentStep > 0 && (
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => handleStepChange('prev')}
                >
                  ← Назад
                </Button>
              )}
              {currentStep < instructions.length - 1 ? (
                <Button 
                  className="flex-1 bg-gradient-to-r from-health-exercise to-health-exercise/80 hover:from-health-exercise/90 hover:to-health-exercise/70"
                  onClick={() => handleStepChange('next')}
                >
                  Далее →
                </Button>
              ) : (
                <Button 
                  className="flex-1 bg-gradient-to-r from-health-activity to-health-activity/80 hover:from-health-activity/90 hover:to-health-activity/70"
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
            className="w-full text-muted-foreground"
            onClick={() => {
              setIsExerciseRunning(false);
              setCurrentStep(0);
            }}
          >
            Отменить тренировку
          </Button>
        </div>
      </PageLayout>
    );
  }

  // Exercise detail
  if (selectedExercise) {
    return (
      <PageLayout title="Упражнение">
        <div className="space-y-6 animate-fade-in">
          <Button variant="ghost" onClick={() => setSelectedExercise(null)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад
          </Button>

          <Card className="p-6 overflow-hidden relative">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-health-exercise/10 to-transparent rounded-bl-full" />
            
            <div className="text-center mb-6 relative">
              <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-health-exercise/20 to-health-exercise/5 flex items-center justify-center mb-4 transform hover:scale-105 transition-transform">
                <span className="text-5xl">{getExerciseIcon(selectedExercise.name)}</span>
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">{selectedExercise.name}</h2>
              <Badge className={`${difficultyColors[selectedExercise.difficulty || 'easy']} border`}>
                {difficultyLabels[selectedExercise.difficulty || 'easy']}
              </Badge>
            </div>

            {/* Description */}
            <div className="bg-secondary/30 rounded-xl p-4 mb-6">
              <p className="text-sm text-muted-foreground leading-relaxed">{selectedExercise.description}</p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="text-center p-4 bg-gradient-to-br from-secondary to-secondary/50 rounded-xl">
                <Clock className="w-6 h-6 mx-auto text-primary mb-2" />
                <p className="text-lg font-bold text-foreground">{selectedExercise.duration_minutes}</p>
                <p className="text-xs text-muted-foreground">минут</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-health-medicine/10 to-health-medicine/5 rounded-xl">
                <Flame className="w-6 h-6 mx-auto text-health-medicine mb-2" />
                <p className="text-lg font-bold text-health-medicine">{selectedExercise.calories}</p>
                <p className="text-xs text-muted-foreground">калорий</p>
              </div>
              <div className="text-center p-4 bg-gradient-to-br from-health-activity/10 to-health-activity/5 rounded-xl">
                <Target className="w-6 h-6 mx-auto text-health-activity mb-2" />
                <p className="text-lg font-bold text-foreground">{selectedExercise.instructions?.length || 0}</p>
                <p className="text-xs text-muted-foreground">шагов</p>
              </div>
            </div>

            {/* Calories banner */}
            <div className="bg-gradient-to-r from-health-medicine/20 via-health-medicine/10 to-health-medicine/20 rounded-xl p-4 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-health-medicine/20 rounded-full flex items-center justify-center">
                  <Flame className="w-6 h-6 text-health-medicine" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Сожжёте за тренировку</p>
                  <p className="text-xl font-bold text-health-medicine">{selectedExercise.calories} ккал</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Эквивалент</p>
                <p className="text-sm font-medium">
                  {selectedExercise.calories && selectedExercise.calories >= 100 ? '🍫 шоколадка' : 
                   selectedExercise.calories && selectedExercise.calories >= 50 ? '🍎 яблоко' : '🍬 конфета'}
                </p>
              </div>
            </div>

            {/* Instructions preview */}
            {selectedExercise.instructions && selectedExercise.instructions.length > 0 && (
              <div className="mb-6">
                <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-health-exercise" />
                  Программа тренировки
                </h3>
                <div className="space-y-2">
                  {selectedExercise.instructions.slice(0, 3).map((instruction, idx) => (
                    <div 
                      key={idx} 
                      className="flex gap-3 text-sm p-3 bg-secondary/30 rounded-xl hover:bg-secondary/50 transition-colors"
                    >
                      <span className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground flex items-center justify-center flex-shrink-0 text-xs font-bold">
                        {idx + 1}
                      </span>
                      <span className="text-foreground leading-relaxed">{instruction}</span>
                    </div>
                  ))}
                  {selectedExercise.instructions.length > 3 && (
                    <p className="text-xs text-muted-foreground text-center py-2">
                      + ещё {selectedExercise.instructions.length - 3} шагов
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Premium CTA Button */}
            {hasSubscription ? (
              <Button 
                className="w-full bg-gradient-to-r from-health-exercise to-health-exercise/80 hover:from-health-exercise/90 hover:to-health-exercise/70 h-14 text-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-lg" 
                size="lg"
                onClick={handleStartExercise}
              >
                <Play className="w-5 h-5 mr-2" />
                Начать тренировку
              </Button>
            ) : (
              <div className="space-y-3">
                <Button 
                  className="w-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 hover:from-yellow-600 hover:via-orange-600 hover:to-red-600 h-14 text-lg text-white transition-all duration-300 hover:scale-[1.02] hover:shadow-lg shadow-orange-500/30" 
                  size="lg"
                  onClick={handleStartExercise}
                >
                  <Crown className="w-5 h-5 mr-2" />
                  Получить Премиум доступ
                </Button>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Lock className="w-3 h-3" />
                  <span>Тренировки доступны с подпиской Премиум</span>
                </div>
              </div>
            )}
          </Card>
        </div>
      </PageLayout>
    );
  }

  // Category exercises list
  if (selectedCategory) {
    return (
      <PageLayout title={selectedCategory.name}>
        <div className="space-y-6 animate-fade-in">
          <Button variant="ghost" onClick={() => setSelectedCategory(null)}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Назад
          </Button>

          <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-secondary to-secondary/30 rounded-2xl">
            <span className="text-4xl">{selectedCategory.icon}</span>
            <div>
              <h2 className="text-xl font-bold text-foreground">{selectedCategory.name}</h2>
              <p className="text-sm text-muted-foreground">{selectedCategory.description}</p>
              <p className="text-xs text-primary mt-1">{filteredExercises.length} упражнений</p>
            </div>
          </div>

          <div className="space-y-3">
            {filteredExercises.length === 0 ? (
              <Card className="p-6 text-center">
                <p className="text-muted-foreground">Нет упражнений в этой категории</p>
              </Card>
            ) : (
              filteredExercises.map((exercise, index) => (
                <Card 
                  key={exercise.id} 
                  className="p-4 cursor-pointer hover:border-primary/50 hover:shadow-md transition-all duration-200 transform hover:-translate-y-0.5"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => setSelectedExercise(exercise)}
                >
                  <div className="flex gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-health-exercise/20 to-health-exercise/5 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">{getExerciseIcon(exercise.name)}</span>
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-medium text-foreground text-sm">{exercise.name}</h4>
                        <Badge className={`${difficultyColors[exercise.difficulty || 'easy']} border text-xs`}>
                          {difficultyLabels[exercise.difficulty || 'easy']}
                        </Badge>
                      </div>
                      
                      <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
                        {exercise.description}
                      </p>
                      
                      <div className="flex items-center gap-3 text-xs">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <Clock className="w-3 h-3" />{exercise.duration_minutes} мин
                        </span>
                        <span className="flex items-center gap-1 text-health-medicine font-medium">
                          <Flame className="w-3 h-3" />{exercise.calories} ккал
                        </span>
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
      <div className="space-y-6 animate-fade-in">
        {/* Daily stats banner */}
        <Card className="p-4 bg-gradient-to-r from-health-exercise/10 via-health-activity/10 to-health-mood/10 border-none">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-health-exercise/20 flex items-center justify-center">
                <Heart className="w-6 h-6 text-health-exercise" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Доступно упражнений</p>
                <p className="text-xl font-bold text-foreground">{exercises.length}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Категорий</p>
              <p className="text-lg font-bold text-health-exercise">{categories.length}</p>
            </div>
          </div>
        </Card>

        {/* Categories */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Категории</h3>
          <div className="grid grid-cols-2 gap-3">
            {categories.map((cat, index) => {
              const catExercises = exercises.filter(e => e.category_id === cat.id);
              const totalCalories = catExercises.reduce((sum, e) => sum + (e.calories || 0), 0);
              return (
                <Card 
                  key={cat.id} 
                  className="p-4 cursor-pointer hover:border-primary/50 hover:shadow-md transition-all duration-200 transform hover:scale-102 overflow-hidden relative"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => setSelectedCategory(cat)}
                >
                  <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/5 to-transparent rounded-bl-full" />
                  <span className="text-3xl mb-2 block">{cat.icon}</span>
                  <p className="font-medium text-foreground text-sm">{cat.name}</p>
                  <p className="text-xs text-muted-foreground">{catExercises.length} упражнений</p>
                  <div className="flex items-center gap-1 text-xs text-health-medicine mt-1">
                    <Flame className="w-3 h-3" />
                    <span>до {totalCalories} ккал</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Popular exercises */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1 flex items-center gap-2">
            <Star className="w-4 h-4 text-health-mood" />
            Популярные упражнения
          </h3>
          <div className="space-y-3">
            {exercises.slice(0, 5).map((exercise, index) => (
              <Card 
                key={exercise.id} 
                className="p-4 cursor-pointer hover:border-primary/50 hover:shadow-md transition-all duration-200"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setSelectedExercise(exercise)}
              >
                <div className="flex gap-4">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-health-exercise/20 to-health-exercise/5 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">{getExerciseIcon(exercise.name)}</span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-foreground text-sm mb-1">{exercise.name}</h4>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />{exercise.duration_minutes} мин
                      </span>
                      <span className="flex items-center gap-1 text-health-medicine">
                        <Flame className="w-3 h-3" />{exercise.calories} ккал
                      </span>
                      <Badge className={`${difficultyColors[exercise.difficulty || 'easy']} border text-xs py-0`}>
                        {difficultyLabels[exercise.difficulty || 'easy']}
                      </Badge>
                    </div>
                  </div>
                  
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="self-center hover:bg-health-exercise/10 hover:text-health-exercise hover:border-health-exercise/50"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedExercise(exercise);
                    }}
                  >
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