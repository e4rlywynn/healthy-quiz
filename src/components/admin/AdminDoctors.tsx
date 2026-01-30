import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, User } from 'lucide-react';

interface Doctor {
  id: string;
  name: string;
  specialization_id: string | null;
  experience_years: number | null;
  rating: number | null;
  price: number | null;
  bio: string | null;
  is_online: boolean | null;
}

interface Specialization {
  id: string;
  name: string;
  icon: string | null;
}

export const AdminDoctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    specialization_id: '',
    experience_years: 0,
    price: 1500,
    bio: '',
    is_online: false
  });
  const { toast } = useToast();

  const fetchData = async () => {
    const [doctorsRes, specsRes] = await Promise.all([
      supabase.from('doctors').select('*').order('name'),
      supabase.from('specializations').select('*').order('name')
    ]);

    if (doctorsRes.data) setDoctors(doctorsRes.data);
    if (specsRes.data) setSpecializations(specsRes.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const payload = {
      ...formData,
      specialization_id: formData.specialization_id || null
    };

    if (editingDoctor) {
      const { error } = await supabase
        .from('doctors')
        .update(payload)
        .eq('id', editingDoctor.id);

      if (error) {
        toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Успешно', description: 'Врач обновлен' });
        setIsDialogOpen(false);
        fetchData();
      }
    } else {
      const { error } = await supabase
        .from('doctors')
        .insert([payload]);

      if (error) {
        toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Успешно', description: 'Врач добавлен' });
        setIsDialogOpen(false);
        fetchData();
      }
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('doctors').delete().eq('id', id);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Успешно', description: 'Врач удален' });
      fetchData();
    }
  };

  const openEditDialog = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setFormData({
      name: doctor.name,
      specialization_id: doctor.specialization_id || '',
      experience_years: doctor.experience_years || 0,
      price: doctor.price || 1500,
      bio: doctor.bio || '',
      is_online: doctor.is_online || false
    });
    setIsDialogOpen(true);
  };

  const openAddDialog = () => {
    setEditingDoctor(null);
    setFormData({
      name: '',
      specialization_id: '',
      experience_years: 0,
      price: 1500,
      bio: '',
      is_online: false
    });
    setIsDialogOpen(true);
  };

  const getSpecName = (specId: string | null) => {
    const spec = specializations.find(s => s.id === specId);
    return spec ? `${spec.icon} ${spec.name}` : 'Не указана';
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Загрузка...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-foreground">Врачи ({doctors.length})</h3>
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
                {editingDoctor ? 'Редактировать врача' : 'Добавить врача'}
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>ФИО</Label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label>Специализация</Label>
                <Select
                  value={formData.specialization_id}
                  onValueChange={(val) => setFormData({ ...formData, specialization_id: val })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Выберите специализацию" />
                  </SelectTrigger>
                  <SelectContent>
                    {specializations.map((spec) => (
                      <SelectItem key={spec.id} value={spec.id}>
                        {spec.icon} {spec.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Стаж (лет)</Label>
                  <Input
                    type="number"
                    value={formData.experience_years}
                    onChange={(e) => setFormData({ ...formData, experience_years: parseInt(e.target.value) || 0 })}
                  />
                </div>
                <div>
                  <Label>Цена (₽)</Label>
                  <Input
                    type="number"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })}
                  />
                </div>
              </div>
              <div>
                <Label>О враче</Label>
                <Input
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label>Онлайн</Label>
                <Switch
                  checked={formData.is_online}
                  onCheckedChange={(val) => setFormData({ ...formData, is_online: val })}
                />
              </div>
              <Button type="submit" className="w-full">
                {editingDoctor ? 'Сохранить' : 'Добавить'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-2">
        {doctors.map((doc) => (
          <Card key={doc.id} className="p-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center">
                <User className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <p className="font-medium text-sm text-foreground">{doc.name}</p>
                <p className="text-xs text-muted-foreground">
                  {getSpecName(doc.specialization_id)} · {doc.price} ₽
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {doc.is_online && (
                <span className="w-2 h-2 rounded-full bg-health-activity"></span>
              )}
              <Button size="icon" variant="ghost" onClick={() => openEditDialog(doc)}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" onClick={() => handleDelete(doc.id)}>
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
