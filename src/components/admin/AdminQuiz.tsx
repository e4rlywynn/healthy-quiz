import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import {
  Plus, Pencil, Trash2, GripVertical, ChevronUp, ChevronDown, Save, X,
  Heart, Star, Zap, Target, Brain, Flame, Droplets, Moon, Sun, Cloud,
  Apple, Dumbbell, Timer, Shield, Eye, Smile, Frown, ThumbsUp, Activity,
  Pill, Stethoscope, TreePine, Wind, Coffee, Music, BookOpen, Camera,
  MapPin, Phone, Mail, Clock, Calendar, Award, Gift, Gem, Crown, Sparkles
} from 'lucide-react';

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  '❤️': Heart, '⭐': Star, '⚡': Zap, '🎯': Target, '🧠': Brain,
  '🔥': Flame, '💧': Droplets, '🌙': Moon, '☀️': Sun, '☁️': Cloud,
  '🍎': Apple, '💪': Dumbbell, '⏱️': Timer, '🛡️': Shield, '👁️': Eye,
  '😊': Smile, '😔': Frown, '👍': ThumbsUp, '📊': Activity, '💊': Pill,
  '🩺': Stethoscope, '🌲': TreePine, '🌬️': Wind, '☕': Coffee, '🎵': Music,
  '📖': BookOpen, '📷': Camera, '📍': MapPin, '📞': Phone, '✉️': Mail,
  '🕐': Clock, '📅': Calendar, '🏆': Award, '🎁': Gift, '💎': Gem,
  '👑': Crown, '✨': Sparkles, '❓': Plus,
};

const AVAILABLE_ICONS = Object.keys(ICON_MAP);

type QuizOption = {
  id: string;
  question_id: string;
  label: string;
  icon: string;
  order_index: number;
};

type QuizQuestion = {
  id: string;
  title: string;
  description: string | null;
  icon: string;
  order_index: number;
  is_active: boolean;
  quiz_options?: QuizOption[];
};

const IconPicker = ({ value, onChange }: { value: string; onChange: (v: string) => void }) => {
  const [open, setOpen] = useState(false);
  const IconComp = ICON_MAP[value] || Plus;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-lg border border-input bg-background flex items-center justify-center hover:bg-accent transition-colors"
      >
        <IconComp className="w-5 h-5 text-primary" />
      </button>
      {open && (
        <div className="absolute z-50 top-12 left-0 bg-popover border border-border rounded-xl shadow-lg p-3 grid grid-cols-6 gap-1.5 w-64">
          {AVAILABLE_ICONS.map((icon) => {
            const IC = ICON_MAP[icon];
            return (
              <button
                key={icon}
                type="button"
                onClick={() => { onChange(icon); setOpen(false); }}
                className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${value === icon ? 'bg-primary/20 ring-2 ring-primary' : 'hover:bg-accent'}`}
              >
                <IC className="w-4 h-4" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export const AdminQuiz = () => {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingQuestion, setEditingQuestion] = useState<QuizQuestion | null>(null);
  const [isNewQuestion, setIsNewQuestion] = useState(false);
  const [editForm, setEditForm] = useState({ title: '', description: '', icon: '❓', is_active: true });
  const [editOptions, setEditOptions] = useState<{ id?: string; label: string; icon: string; order_index: number }[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);

  const fetchQuestions = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('quiz_questions')
      .select('*')
      .order('order_index');

    if (error) { toast.error('Ошибка загрузки'); setLoading(false); return; }

    const questionsWithOptions: QuizQuestion[] = [];
    for (const q of data || []) {
      const { data: opts } = await supabase
        .from('quiz_options')
        .select('*')
        .eq('question_id', q.id)
        .order('order_index');
      questionsWithOptions.push({ ...q, quiz_options: opts || [] });
    }
    setQuestions(questionsWithOptions);
    setLoading(false);
  };

  useEffect(() => { fetchQuestions(); }, []);

  const openNewDialog = () => {
    setIsNewQuestion(true);
    setEditForm({ title: '', description: '', icon: '❓', is_active: true });
    setEditOptions([]);
    setEditingQuestion(null);
    setDialogOpen(true);
  };

  const openEditDialog = (q: QuizQuestion) => {
    setIsNewQuestion(false);
    setEditingQuestion(q);
    setEditForm({ title: q.title, description: q.description || '', icon: q.icon || '❓', is_active: q.is_active });
    setEditOptions((q.quiz_options || []).map(o => ({ id: o.id, label: o.label, icon: o.icon || '✅', order_index: o.order_index })));
    setDialogOpen(true);
  };

  const addOption = () => {
    setEditOptions(prev => [...prev, { label: '', icon: '✅', order_index: prev.length }]);
  };

  const removeOption = (idx: number) => {
    setEditOptions(prev => prev.filter((_, i) => i !== idx).map((o, i) => ({ ...o, order_index: i })));
  };

  const saveQuestion = async () => {
    if (!editForm.title.trim()) { toast.error('Введите заголовок вопроса'); return; }

    if (isNewQuestion) {
      const maxOrder = questions.length > 0 ? Math.max(...questions.map(q => q.order_index)) + 1 : 0;
      const { data: newQ, error } = await supabase
        .from('quiz_questions')
        .insert({ title: editForm.title, description: editForm.description || null, icon: editForm.icon, order_index: maxOrder, is_active: editForm.is_active })
        .select()
        .single();

      if (error || !newQ) { toast.error('Ошибка создания'); return; }

      if (editOptions.length > 0) {
        const opts = editOptions.filter(o => o.label.trim()).map((o, i) => ({
          question_id: newQ.id, label: o.label, icon: o.icon, order_index: i,
        }));
        if (opts.length > 0) {
          const { error: optErr } = await supabase.from('quiz_options').insert(opts);
          if (optErr) toast.error('Ошибка сохранения вариантов');
        }
      }
      toast.success('Вопрос создан');
    } else if (editingQuestion) {
      const { error } = await supabase
        .from('quiz_questions')
        .update({ title: editForm.title, description: editForm.description || null, icon: editForm.icon, is_active: editForm.is_active })
        .eq('id', editingQuestion.id);

      if (error) { toast.error('Ошибка обновления'); return; }

      // Delete old options, insert new
      await supabase.from('quiz_options').delete().eq('question_id', editingQuestion.id);
      const opts = editOptions.filter(o => o.label.trim()).map((o, i) => ({
        question_id: editingQuestion.id, label: o.label, icon: o.icon, order_index: i,
      }));
      if (opts.length > 0) {
        await supabase.from('quiz_options').insert(opts);
      }
      toast.success('Вопрос обновлён');
    }

    setDialogOpen(false);
    fetchQuestions();
  };

  const deleteQuestion = async (id: string) => {
    const { error } = await supabase.from('quiz_questions').delete().eq('id', id);
    if (error) { toast.error('Ошибка удаления'); return; }
    toast.success('Вопрос удалён');
    fetchQuestions();
  };

  const moveQuestion = async (idx: number, direction: 'up' | 'down') => {
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= questions.length) return;

    const a = questions[idx];
    const b = questions[swapIdx];

    await Promise.all([
      supabase.from('quiz_questions').update({ order_index: b.order_index }).eq('id', a.id),
      supabase.from('quiz_questions').update({ order_index: a.order_index }).eq('id', b.id),
    ]);
    fetchQuestions();
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-32">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{questions.length} вопросов</p>
        <Button size="sm" onClick={openNewDialog}><Plus className="w-4 h-4 mr-1" /> Добавить</Button>
      </div>

      {questions.length === 0 && (
        <Card className="p-8 text-center text-muted-foreground">
          <p>Пока нет вопросов. Нажмите «Добавить» чтобы создать первый.</p>
        </Card>
      )}

      {questions.map((q, idx) => {
        const IconComp = ICON_MAP[q.icon] || Plus;
        return (
          <Card key={q.id} className={`p-4 ${!q.is_active ? 'opacity-50' : ''}`}>
            <div className="flex items-start gap-3">
              <div className="flex flex-col items-center gap-1 pt-1">
                <button onClick={() => moveQuestion(idx, 'up')} disabled={idx === 0} className="text-muted-foreground hover:text-foreground disabled:opacity-30">
                  <ChevronUp className="w-4 h-4" />
                </button>
                <GripVertical className="w-4 h-4 text-muted-foreground/40" />
                <button onClick={() => moveQuestion(idx, 'down')} disabled={idx === questions.length - 1} className="text-muted-foreground hover:text-foreground disabled:opacity-30">
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>

              <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <IconComp className="w-4.5 h-4.5 text-primary" />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm text-foreground truncate">{q.title}</p>
                  {!q.is_active && <span className="text-[10px] bg-muted px-1.5 py-0.5 rounded">скрыт</span>}
                </div>
                {q.description && <p className="text-xs text-muted-foreground mt-0.5 truncate">{q.description}</p>}
                {q.quiz_options && q.quiz_options.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {q.quiz_options.map(opt => {
                      const OIC = ICON_MAP[opt.icon] || Plus;
                      return (
                        <span key={opt.id} className="text-[11px] bg-secondary/50 text-secondary-foreground px-2 py-1 rounded-md flex items-center gap-1">
                          <OIC className="w-3 h-3" /> {opt.label}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => openEditDialog(q)}>
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => deleteQuestion(q.id)}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </Card>
        );
      })}

      {/* Edit / Create Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-md max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{isNewQuestion ? 'Новый вопрос' : 'Редактировать вопрос'}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex items-end gap-3">
              <div>
                <Label className="text-xs mb-1 block">Иконка</Label>
                <IconPicker value={editForm.icon} onChange={(v) => setEditForm(f => ({ ...f, icon: v }))} />
              </div>
              <div className="flex-1">
                <Label className="text-xs mb-1 block">Заголовок *</Label>
                <Input value={editForm.title} onChange={e => setEditForm(f => ({ ...f, title: e.target.value }))} placeholder="Текст вопроса" />
              </div>
            </div>

            <div>
              <Label className="text-xs mb-1 block">Описание</Label>
              <Input value={editForm.description} onChange={e => setEditForm(f => ({ ...f, description: e.target.value }))} placeholder="Необязательное пояснение" />
            </div>

            <div className="flex items-center gap-2">
              <Switch checked={editForm.is_active} onCheckedChange={v => setEditForm(f => ({ ...f, is_active: v }))} />
              <Label className="text-sm">Активный</Label>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <Label className="text-xs">Варианты ответов</Label>
                <Button size="sm" variant="outline" onClick={addOption} className="h-7 text-xs">
                  <Plus className="w-3 h-3 mr-1" /> Вариант
                </Button>
              </div>
              <div className="space-y-2">
                {editOptions.map((opt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <IconPicker value={opt.icon} onChange={(v) => setEditOptions(prev => prev.map((o, j) => j === i ? { ...o, icon: v } : o))} />
                    <Input
                      value={opt.label}
                      onChange={e => setEditOptions(prev => prev.map((o, j) => j === i ? { ...o, label: e.target.value } : o))}
                      placeholder={`Вариант ${i + 1}`}
                      className="flex-1"
                    />
                    <Button size="icon" variant="ghost" className="h-8 w-8 shrink-0 text-destructive" onClick={() => removeOption(i)}>
                      <X className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
                {editOptions.length === 0 && (
                  <p className="text-xs text-muted-foreground text-center py-3">Нет вариантов ответа</p>
                )}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Отмена</Button>
            <Button onClick={saveQuestion}><Save className="w-4 h-4 mr-1" /> Сохранить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
