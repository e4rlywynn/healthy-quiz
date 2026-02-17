import { useState, useEffect, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Plus, Pencil, Trash2, User, Globe, Upload, X } from 'lucide-react';

const LOCALES = ['ru', 'en', 'es', 'de', 'fr', 'pt'] as const;
type Locale = typeof LOCALES[number];

const LOCALE_LABELS: Record<Locale, string> = {
  ru: '🇷🇺 RU', en: '🇬🇧 EN', es: '🇪🇸 ES', de: '🇩🇪 DE', fr: '🇫🇷 FR', pt: '🇵🇹 PT',
};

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

interface DoctorLocalization {
  id?: string;
  doctor_id: string;
  locale: string;
  name_override: string | null;
  photo_url: string | null;
}

export const AdminDoctors = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<Doctor | null>(null);
  const [locDialogDoctor, setLocDialogDoctor] = useState<Doctor | null>(null);
  const [localizations, setLocalizations] = useState<Record<string, DoctorLocalization>>({});
  const [locSaving, setLocSaving] = useState(false);
  const [uploadingLocale, setUploadingLocale] = useState<string | null>(null);
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const [formData, setFormData] = useState({
    name: '', specialization_id: '', experience_years: 0, price: 1500, bio: '', is_online: false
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

  useEffect(() => { fetchData(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...formData, specialization_id: formData.specialization_id || null };

    if (editingDoctor) {
      const { error } = await supabase.from('doctors').update(payload).eq('id', editingDoctor.id);
      if (error) { toast({ title: 'Ошибка', description: error.message, variant: 'destructive' }); }
      else { toast({ title: 'Успешно', description: 'Врач обновлен' }); setIsDialogOpen(false); fetchData(); }
    } else {
      const { error } = await supabase.from('doctors').insert([payload]);
      if (error) { toast({ title: 'Ошибка', description: error.message, variant: 'destructive' }); }
      else { toast({ title: 'Успешно', description: 'Врач добавлен' }); setIsDialogOpen(false); fetchData(); }
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from('doctors').delete().eq('id', id);
    if (error) { toast({ title: 'Ошибка', description: error.message, variant: 'destructive' }); }
    else { toast({ title: 'Успешно', description: 'Врач удален' }); fetchData(); }
  };

  const openEditDialog = (doctor: Doctor) => {
    setEditingDoctor(doctor);
    setFormData({
      name: doctor.name, specialization_id: doctor.specialization_id || '',
      experience_years: doctor.experience_years || 0, price: doctor.price || 1500,
      bio: doctor.bio || '', is_online: doctor.is_online || false
    });
    setIsDialogOpen(true);
  };

  const openAddDialog = () => {
    setEditingDoctor(null);
    setFormData({ name: '', specialization_id: '', experience_years: 0, price: 1500, bio: '', is_online: false });
    setIsDialogOpen(true);
  };

  const getSpecName = (specId: string | null) => {
    const spec = specializations.find(s => s.id === specId);
    return spec ? `${spec.icon} ${spec.name}` : 'Не указана';
  };

  const openLocDialog = async (doctor: Doctor) => {
    setLocDialogDoctor(doctor);
    const { data } = await (supabase.from('doctor_localizations') as any)
      .select('*')
      .eq('doctor_id', doctor.id);

    const locMap: Record<string, DoctorLocalization> = {};
    for (const locale of LOCALES) {
      const existing = data?.find((d: any) => d.locale === locale);
      locMap[locale] = existing || { doctor_id: doctor.id, locale, name_override: null, photo_url: null };
    }
    setLocalizations(locMap);
  };

  const updateLocField = (locale: string, field: 'name_override', value: string) => {
    setLocalizations(prev => ({
      ...prev,
      [locale]: { ...prev[locale], [field]: value || null }
    }));
  };

  const handlePhotoUpload = async (locale: string, file: File) => {
    if (!locDialogDoctor) return;
    setUploadingLocale(locale);
    const ext = file.name.split('.').pop();
    const path = `${locDialogDoctor.id}/${locale}.${ext}`;

    const { error: uploadError } = await supabase.storage.from('doctor-photos').upload(path, file, { upsert: true });
    if (uploadError) {
      toast({ title: 'Ошибка загрузки', description: uploadError.message, variant: 'destructive' });
      setUploadingLocale(null);
      return;
    }

    const { data: urlData } = supabase.storage.from('doctor-photos').getPublicUrl(path);
    const photoUrl = urlData.publicUrl + '?t=' + Date.now(); // cache bust

    setLocalizations(prev => ({
      ...prev,
      [locale]: { ...prev[locale], photo_url: photoUrl }
    }));
    setUploadingLocale(null);
  };

  const removePhoto = (locale: string) => {
    setLocalizations(prev => ({
      ...prev,
      [locale]: { ...prev[locale], photo_url: null }
    }));
  };

  const saveLocalizations = async () => {
    if (!locDialogDoctor) return;
    setLocSaving(true);

    for (const locale of LOCALES) {
      const loc = localizations[locale];
      if (!loc) continue;

      const hasData = loc.name_override || loc.photo_url;

      if (loc.id) {
        // Update existing
        await (supabase.from('doctor_localizations') as any)
          .update({ name_override: loc.name_override, photo_url: loc.photo_url })
          .eq('id', loc.id);
      } else if (hasData) {
        // Insert new only if has data
        await (supabase.from('doctor_localizations') as any)
          .insert({ doctor_id: locDialogDoctor.id, locale, name_override: loc.name_override, photo_url: loc.photo_url });
      }
    }

    toast({ title: 'Сохранено', description: 'Локализации обновлены' });
    setLocSaving(false);
    setLocDialogDoctor(null);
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
              <Plus className="w-4 h-4 mr-1" /> Добавить
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editingDoctor ? 'Редактировать врача' : 'Добавить врача'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>ФИО</Label>
                <Input value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
              </div>
              <div>
                <Label>Специализация</Label>
                <Select value={formData.specialization_id} onValueChange={(val) => setFormData({ ...formData, specialization_id: val })}>
                  <SelectTrigger><SelectValue placeholder="Выберите специализацию" /></SelectTrigger>
                  <SelectContent>
                    {specializations.map((spec) => (
                      <SelectItem key={spec.id} value={spec.id}>{spec.icon} {spec.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Стаж (лет)</Label>
                  <Input type="number" value={formData.experience_years} onChange={(e) => setFormData({ ...formData, experience_years: parseInt(e.target.value) || 0 })} />
                </div>
                <div>
                  <Label>Цена (₽)</Label>
                  <Input type="number" value={formData.price} onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })} />
                </div>
              </div>
              <div>
                <Label>О враче</Label>
                <Input value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} />
              </div>
              <div className="flex items-center justify-between">
                <Label>Онлайн</Label>
                <Switch checked={formData.is_online} onCheckedChange={(val) => setFormData({ ...formData, is_online: val })} />
              </div>
              <Button type="submit" className="w-full">{editingDoctor ? 'Сохранить' : 'Добавить'}</Button>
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
            <div className="flex items-center gap-1">
              {doc.is_online && <span className="w-2 h-2 rounded-full bg-health-activity" />}
              <Button size="icon" variant="ghost" onClick={() => openLocDialog(doc)} title="Локализации">
                <Globe className="w-4 h-4" />
              </Button>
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

      <Dialog open={!!locDialogDoctor} onOpenChange={(open) => !open && setLocDialogDoctor(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-sm">
              <Globe className="w-4 h-4" />
              Локализации · {locDialogDoctor?.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
            {LOCALES.map(locale => {
              const loc = localizations[locale];
              if (!loc) return null;

              return (
                <div key={locale} className="flex items-start gap-2 py-2 border-b border-border/40 last:border-0">
                  {/* Locale tag */}
                  <span className="text-xs font-medium text-muted-foreground w-12 pt-1.5 flex-shrink-0">
                    {LOCALE_LABELS[locale]}
                  </span>

                  {/* Photo */}
                  <div className="flex-shrink-0">
                    {loc.photo_url ? (
                      <div className="relative w-9 h-9 rounded-lg overflow-hidden group">
                        <img src={loc.photo_url} alt="" className="w-full h-full object-cover" />
                        <button
                          onClick={() => removePhoto(locale)}
                          className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity"
                        >
                          <X className="w-3 h-3 text-white" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => fileInputRefs.current[locale]?.click()}
                        disabled={uploadingLocale === locale}
                        className="w-9 h-9 rounded-lg border border-dashed border-border/60 flex items-center justify-center hover:border-primary/50 hover:bg-muted/30 transition-colors"
                      >
                        {uploadingLocale === locale ? (
                          <div className="w-3 h-3 border border-primary border-t-transparent rounded-full animate-spin" />
                        ) : (
                          <Upload className="w-3 h-3 text-muted-foreground" />
                        )}
                      </button>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      ref={el => { fileInputRefs.current[locale] = el; }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handlePhotoUpload(locale, file);
                        e.target.value = '';
                      }}
                    />
                  </div>

                  {/* Name override */}
                  <Input
                    placeholder={locDialogDoctor?.name || 'Имя'}
                    value={loc.name_override || ''}
                    onChange={(e) => updateLocField(locale, 'name_override', e.target.value)}
                    className="h-9 text-xs flex-1"
                  />
                </div>
              );
            })}
          </div>

          <Button onClick={saveLocalizations} disabled={locSaving} size="sm" className="w-full">
            {locSaving ? 'Сохранение...' : 'Сохранить локализации'}
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
};
