import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';

interface Medication {
  id: string;
  name: string;
  description: string | null;
  dosage_form: string | null;
  icon: string | null;
}

export const AdminMedications = () => {
  const [medications, setMedications] = useState<Medication[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingMedication, setEditingMedication] = useState<Medication | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    dosage_form: '',
    icon: '💊'
  });
  const { toast } = useToast();

  const fetchMedications = async () => {
    const { data, error } = await supabase
      .from('medications')
      .select('*')
      .order('name');

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      setMedications(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchMedications();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingMedication) {
      const { error } = await supabase
        .from('medications')
        .update(formData)
        .eq('id', editingMedication.id);

      if (error) {
        toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Успешно', description: 'Лекарство обновлено' });
        setIsDialogOpen(false);
        fetchMedications();
      }
    } else {
      const { error } = await supabase
        .from('medications')
        .insert([formData]);

      if (error) {
        toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Успешно', description: 'Лекарство добавлено' });
        setIsDialogOpen(false);
        fetchMedications();
      }
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from('medications')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Успешно', description: 'Лекарство удалено' });
      fetchMedications();
    }
  };

  const openEditDialog = (medication: Medication) => {
    setEditingMedication(medication);
    setFormData({
      name: medication.name,
      description: medication.description || '',
      dosage_form: medication.dosage_form || '',
      icon: medication.icon || '💊'
    });
    setIsDialogOpen(true);
  };

  const openAddDialog = () => {
    setEditingMedication(null);
    setFormData({ name: '', description: '', dosage_form: '', icon: '💊' });
    setIsDialogOpen(true);
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Загрузка...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-foreground">Список лекарств ({medications.length})</h3>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" onClick={openAddDialog}>
              <Plus className="w-4 h-4 mr-1" />
              Добавить
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingMedication ? 'Редактировать лекарство' : 'Добавить лекарство'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Название</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Описание</Label>
                <Input
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
              <div>
                <Label>Форма выпуска</Label>
                <Input
                  value={formData.dosage_form}
                  onChange={(e) => setFormData({ ...formData, dosage_form: e.target.value })}
                  placeholder="таблетки, капсулы, капли..."
                />
              </div>
              <div>
                <Label>Иконка</Label>
                <Input
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="💊"
                />
              </div>
              <Button type="submit" className="w-full">
                {editingMedication ? 'Сохранить' : 'Добавить'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-2">
        {medications.map((med) => (
          <Card key={med.id} className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-xl">{med.icon}</span>
              <div>
                <p className="font-medium text-sm text-foreground">{med.name}</p>
                <p className="text-xs text-muted-foreground">{med.dosage_form}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="icon" variant="ghost" onClick={() => openEditDialog(med)}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" onClick={() => handleDelete(med.id)}>
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
