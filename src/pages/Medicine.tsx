import { useState, useEffect } from 'react';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { 
  Pill, 
  Plus, 
  Clock, 
  Calendar,
  Check,
  Bell,
  ChevronRight,
  Trash2,
  Info,
  Star,
  Sparkles
} from "lucide-react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";
import { ScrollArea } from "@/components/ui/scroll-area";
import congelumProduct from '@/assets/products/congelum-product.png';

interface Medication {
  id: string;
  name: string;
  icon: string | null;
  dosage_form: string | null;
  description: string | null;
}

interface UserMedication {
  id: string;
  medication_id: string;
  dosage: string;
  frequency: string;
  times_per_day: number | null;
  start_date: string;
  end_date: string | null;
  medications: Medication;
}

const Medicine = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [medications, setMedications] = useState<Medication[]>([]);
  const [userMedications, setUserMedications] = useState<UserMedication[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedMedication, setSelectedMedication] = useState<Medication | null>(null);
  const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    medication_id: '',
    dosage: '',
    frequency: 'once_daily',
    times_per_day: 1,
    start_date: format(new Date(), 'yyyy-MM-dd'),
    end_date: ''
  });

  const fetchData = async () => {
    const [medsRes, userMedsRes] = await Promise.all([
      supabase.from('medications').select('*').order('name'),
      user ? supabase
        .from('user_medications')
        .select('*, medications(*)')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false }) : Promise.resolve({ data: [] })
    ]);

    if (medsRes.data) setMedications(medsRes.data);
    if (userMedsRes.data) setUserMedications(userMedsRes.data as UserMedication[]);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, [user]);

  const handleAddMedication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      toast({ title: 'Ошибка', description: 'Войдите в систему', variant: 'destructive' });
      return;
    }

    const { error } = await supabase.from('user_medications').insert([{
      user_id: user.id,
      medication_id: formData.medication_id,
      dosage: formData.dosage,
      frequency: formData.frequency,
      times_per_day: formData.times_per_day,
      start_date: formData.start_date,
      end_date: formData.end_date || null
    }]);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Успешно', description: 'Лекарство добавлено в курс' });
      setIsDialogOpen(false);
      setFormData({
        medication_id: '',
        dosage: '',
        frequency: 'once_daily',
        times_per_day: 1,
        start_date: format(new Date(), 'yyyy-MM-dd'),
        end_date: ''
      });
      fetchData();
    }
  };

  const handleTakeMedication = async (userMedicationId: string) => {
    if (!user) return;

    const { error } = await supabase.from('medication_logs').insert([{
      user_medication_id: userMedicationId,
      user_id: user.id,
      status: 'taken'
    }]);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: '✓ Принято', description: 'Отметка сохранена' });
    }
  };

  const handleRemoveMedication = async (id: string) => {
    const { error } = await supabase
      .from('user_medications')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Удалено', description: 'Лекарство удалено из курса' });
      fetchData();
    }
  };

  const getFrequencyLabel = (freq: string) => {
    const labels: Record<string, string> = {
      once_daily: '1 раз в день',
      twice_daily: '2 раза в день',
      three_times_daily: '3 раза в день',
      as_needed: 'По необходимости'
    };
    return labels[freq] || freq;
  };

  const renderMarkdownDescription = (description: string) => {
    // Simple markdown-like rendering for the description
    const lines = description.split('\n');
    return lines.map((line, index) => {
      // Bold text with **
      let processedLine = line.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
      
      // Headers with #
      if (line.startsWith('### ')) {
        return (
          <h3 key={index} className="text-xl font-bold text-foreground mt-4 mb-2" 
              dangerouslySetInnerHTML={{ __html: processedLine.replace('### ', '') }} />
        );
      }
      if (line.startsWith('## ')) {
        return (
          <h2 key={index} className="text-2xl font-bold text-foreground mt-4 mb-2" 
              dangerouslySetInnerHTML={{ __html: processedLine.replace('## ', '') }} />
        );
      }
      
      // List items with •
      if (line.startsWith('• ')) {
        return (
          <div key={index} className="flex items-start gap-2 my-1">
            <span className="text-primary mt-0.5">•</span>
            <span className="text-foreground" dangerouslySetInnerHTML={{ __html: processedLine.replace('• ', '') }} />
          </div>
        );
      }
      
      // Emoji-prefixed lines (like 🔥, 🌿, etc.)
      if (/^[🍫✨🔥🌿💪⭐📋]/.test(line)) {
        return (
          <p key={index} className="text-foreground my-2 font-medium" 
             dangerouslySetInnerHTML={{ __html: processedLine }} />
        );
      }
      
      // Quote-style testimonials
      if (line.startsWith('«') || line.startsWith('"')) {
        return (
          <p key={index} className="text-muted-foreground italic my-2 pl-3 border-l-2 border-primary/30" 
             dangerouslySetInnerHTML={{ __html: processedLine }} />
        );
      }
      
      // Empty lines
      if (line.trim() === '') {
        return <div key={index} className="h-2" />;
      }
      
      // Default paragraph
      return (
        <p key={index} className="text-foreground my-1" 
           dangerouslySetInnerHTML={{ __html: processedLine }} />
      );
    });
  };

  if (loading) {
    return (
      <PageLayout title="Приём лекарств">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Приём лекарств">
      <div className="space-y-6">
        {/* Add Medication Button */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full">
              <Plus className="w-4 h-4 mr-2" />
              Добавить лекарство
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Добавить лекарство в курс</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddMedication} className="space-y-4">
              <div>
                <Label>Лекарство</Label>
                <Select
                  value={formData.medication_id}
                  onValueChange={(val) => setFormData({ ...formData, medication_id: val })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите лекарство" />
                  </SelectTrigger>
                  <SelectContent>
                    {medications.map((med) => (
                      <SelectItem key={med.id} value={med.id}>
                        {med.icon} {med.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Дозировка</Label>
                <Input
                  value={formData.dosage}
                  onChange={(e) => setFormData({ ...formData, dosage: e.target.value })}
                  placeholder="Например: 500 мг"
                  required
                />
              </div>

              <div>
                <Label>Частота приёма</Label>
                <Select
                  value={formData.frequency}
                  onValueChange={(val) => setFormData({ ...formData, frequency: val })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="once_daily">1 раз в день</SelectItem>
                    <SelectItem value="twice_daily">2 раза в день</SelectItem>
                    <SelectItem value="three_times_daily">3 раза в день</SelectItem>
                    <SelectItem value="as_needed">По необходимости</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Начало курса</Label>
                  <Input
                    type="date"
                    value={formData.start_date}
                    onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label>Конец курса</Label>
                  <Input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                  />
                </div>
              </div>

              <Button type="submit" className="w-full">
                Добавить в курс
              </Button>
            </form>
          </DialogContent>
        </Dialog>

        {/* Today's Schedule */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">
            Мой курс лечения
          </h3>
          
          {userMedications.length === 0 ? (
            <Card className="p-6 text-center">
              <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">Нет лекарств в курсе</p>
              <p className="text-sm text-muted-foreground mt-1">
                Добавьте лекарство, чтобы отслеживать приём
              </p>
            </Card>
          ) : (
            <div className="space-y-3">
              {userMedications.map((userMed) => (
                <Card key={userMed.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-health-medicine/10 flex items-center justify-center">
                        <span className="text-xl">{userMed.medications.icon || '💊'}</span>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{userMed.medications.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {userMed.dosage} · {getFrequencyLabel(userMed.frequency)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button 
                        size="sm" 
                        onClick={() => handleTakeMedication(userMed.id)}
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="icon" 
                        variant="ghost"
                        onClick={() => handleRemoveMedication(userMed.id)}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </div>
                  </div>
                  
                  {userMed.end_date && (
                    <div className="mt-3 pt-3 border-t border-border">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        <span>Курс до {format(new Date(userMed.end_date), 'd MMMM', { locale: ru })}</span>
                      </div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Available Medications */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">
            Доступные лекарства ({medications.length})
          </h3>
          <Card className="divide-y divide-border">
            {medications.map((med) => (
              <div 
                key={med.id} 
                className="p-3 flex items-center justify-between cursor-pointer hover:bg-secondary/50 transition-colors"
                onClick={() => {
                  setSelectedMedication(med);
                  setIsDetailDialogOpen(true);
                }}
              >
                <div className="flex items-center gap-3">
                  {med.name === 'Congelum' ? (
                    <div className="w-10 h-12 rounded-lg overflow-hidden border border-primary/20 bg-white flex-shrink-0">
                      <img 
                        src={congelumProduct} 
                        alt="Congelum"
                        className="w-full h-full object-contain p-0.5"
                      />
                    </div>
                  ) : (
                    <span className="text-lg">{med.icon}</span>
                  )}
                  <div>
                    <p className="text-sm font-medium text-foreground">{med.name}</p>
                    <p className="text-xs text-muted-foreground">{med.dosage_form}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {med.description && (
                    <Info className="w-4 h-4 text-primary" />
                  )}
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Medication Detail Dialog */}
        <Dialog open={isDetailDialogOpen} onOpenChange={setIsDetailDialogOpen}>
          <DialogContent className="max-w-md max-h-[85vh]">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-3">
                {selectedMedication?.name === 'Congelum' ? (
                  <div className="w-16 h-20 rounded-xl overflow-hidden border-2 border-primary/20 shadow-md bg-white flex-shrink-0">
                    <img 
                      src={congelumProduct} 
                      alt="Congelum"
                      className="w-full h-full object-contain p-1"
                    />
                  </div>
                ) : (
                  <span className="text-2xl">{selectedMedication?.icon || '💊'}</span>
                )}
                <div>
                  <span className="text-xl">{selectedMedication?.name}</span>
                  {selectedMedication?.dosage_form && (
                    <p className="text-sm font-normal text-muted-foreground">
                      {selectedMedication.dosage_form}
                    </p>
                  )}
                </div>
              </DialogTitle>
            </DialogHeader>
            
            {/* Product hero image for Congelum */}
            {selectedMedication?.name === 'Congelum' && (
              <div className="rounded-xl overflow-hidden mb-2">
                <img 
                  src={congelumProduct}
                  alt="Congelum Product"
                  className="w-full h-32 object-contain bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/30 dark:to-cyan-950/30"
                />
              </div>
            )}
            
            <ScrollArea className="max-h-[50vh] pr-4">
              {selectedMedication?.description ? (
                <div className="py-2">
                  {renderMarkdownDescription(selectedMedication.description)}
                </div>
              ) : (
                <div className="py-8 text-center">
                  <Pill className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">Описание недоступно</p>
                </div>
              )}
            </ScrollArea>
            <div className="flex gap-2 mt-4">
              <Button 
                className="flex-1"
                onClick={() => {
                  if (selectedMedication) {
                    setFormData({ ...formData, medication_id: selectedMedication.id });
                    setIsDetailDialogOpen(false);
                    setIsDialogOpen(true);
                  }
                }}
              >
                <Plus className="w-4 h-4 mr-2" />
                Добавить в курс
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </PageLayout>
  );
};

export default Medicine;
