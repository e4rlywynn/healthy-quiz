import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, Users } from 'lucide-react';

interface Group {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  members_count: number | null;
  is_active: boolean | null;
}

export const AdminGroups = () => {
  const [groups, setGroups] = useState<Group[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingGroup, setEditingGroup] = useState<Group | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '👥',
    is_active: true
  });
  const { toast } = useToast();

  const fetchGroups = async () => {
    const { data, error } = await supabase
      .from('community_groups')
      .select('*')
      .order('name');

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      setGroups(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchGroups();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (editingGroup) {
      const { error } = await supabase
        .from('community_groups')
        .update(formData)
        .eq('id', editingGroup.id);

      if (error) {
        toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Успешно', description: 'Группа обновлена' });
        setIsDialogOpen(false);
        fetchGroups();
      }
    } else {
      const { error } = await supabase
        .from('community_groups')
        .insert([formData]);

      if (error) {
        toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
      } else {
        toast({ title: 'Успешно', description: 'Группа создана' });
        setIsDialogOpen(false);
        fetchGroups();
      }
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase
      .from('community_groups')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Успешно', description: 'Группа удалена' });
      fetchGroups();
    }
  };

  const toggleActive = async (group: Group) => {
    const { error } = await supabase
      .from('community_groups')
      .update({ is_active: !group.is_active })
      .eq('id', group.id);

    if (!error) {
      fetchGroups();
    }
  };

  const openEditDialog = (group: Group) => {
    setEditingGroup(group);
    setFormData({
      name: group.name,
      description: group.description || '',
      icon: group.icon || '👥',
      is_active: group.is_active ?? true
    });
    setIsDialogOpen(true);
  };

  const openAddDialog = () => {
    setEditingGroup(null);
    setFormData({ name: '', description: '', icon: '👥', is_active: true });
    setIsDialogOpen(true);
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Загрузка...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-semibold text-foreground">Группы ({groups.length})</h3>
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
                {editingGroup ? 'Редактировать группу' : 'Создать группу'}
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
                <Label>Иконка</Label>
                <Input
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="👥"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label>Активна</Label>
                <Switch
                  checked={formData.is_active}
                  onCheckedChange={(val) => setFormData({ ...formData, is_active: val })}
                />
              </div>
              <Button type="submit" className="w-full">
                {editingGroup ? 'Сохранить' : 'Создать'}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="space-y-2">
        {groups.map((group) => (
          <Card key={group.id} className={`p-3 flex items-center justify-between ${!group.is_active ? 'opacity-50' : ''}`}>
            <div className="flex items-center gap-3">
              <span className="text-xl">{group.icon}</span>
              <div>
                <p className="font-medium text-sm text-foreground">{group.name}</p>
                <p className="text-xs text-muted-foreground">
                  <Users className="w-3 h-3 inline mr-1" />
                  {group.members_count} участников
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                checked={group.is_active ?? true}
                onCheckedChange={() => toggleActive(group)}
              />
              <Button size="icon" variant="ghost" onClick={() => openEditDialog(group)}>
                <Pencil className="w-4 h-4" />
              </Button>
              <Button size="icon" variant="ghost" onClick={() => handleDelete(group.id)}>
                <Trash2 className="w-4 h-4 text-destructive" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
