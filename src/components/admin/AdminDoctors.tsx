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
import { getRegionalDoctorPhoto } from '@/lib/doctorPhotos';
import type { RegionCode } from '@/hooks/useRegion';

const LOCALES = ['ru', 'en', 'es', 'de', 'fr', 'pt'] as const;
type Locale = typeof LOCALES[number];

const LOCALE_LABELS: Record<Locale, string> = {
  ru: '🇷🇺 RU', en: '🇬🇧 EN', es: '🇪🇸 ES', de: '🇩🇪 DE', fr: '🇫🇷 FR', pt: '🇵🇹 PT',
};

// Regional doctor names — same as useRegion.tsx regionDoctorNames
const REGIONAL_NAMES: Record<Locale, { male: string[]; female: string[] }> = {
  ru: {
    male: ['Алексей Петров', 'Дмитрий Сидоров', 'Михаил Козлов', 'Андрей Новиков', 'Сергей Морозов'],
    female: ['Елена Иванова', 'Ольга Смирнова', 'Наталья Волкова', 'Анна Соколова', 'Мария Лебедева'],
  },
  en: {
    male: ['Dr. James Wilson', 'Dr. Robert Smith', 'Dr. Michael Brown', 'Dr. David Johnson', 'Dr. William Davis'],
    female: ['Dr. Sarah Miller', 'Dr. Emily Anderson', 'Dr. Jessica Taylor', 'Dr. Amanda White', 'Dr. Rachel Green'],
  },
  es: {
    male: ['Dr. Carlos García', 'Dr. Antonio López', 'Dr. José Martínez', 'Dr. Manuel Rodríguez', 'Dr. Francisco Hernández'],
    female: ['Dra. María Sánchez', 'Dra. Carmen Fernández', 'Dra. Isabel González', 'Dra. Ana Díaz', 'Dra. Laura Pérez'],
  },
  de: {
    male: ['Dr. Thomas Müller', 'Dr. Klaus Schmidt', 'Dr. Hans Weber', 'Dr. Michael Fischer', 'Dr. Stefan Wagner'],
    female: ['Dr. Sabine Becker', 'Dr. Andrea Schneider', 'Dr. Monika Hoffmann', 'Dr. Claudia Schäfer', 'Dr. Petra Koch'],
  },
  fr: {
    male: ['Dr. Pierre Dupont', 'Dr. Jean-Luc Martin', 'Dr. François Bernard', 'Dr. Michel Dubois', 'Dr. Philippe Moreau'],
    female: ['Dr. Marie Laurent', 'Dr. Sophie Thomas', 'Dr. Isabelle Robert', 'Dr. Claire Richard', 'Dr. Nathalie Petit'],
  },
  pt: {
    male: ['Dr. Manuel Santos', 'Dr. António Silva', 'Dr. José Costa', 'Dr. Ricardo Ferreira', 'Dr. Pedro Oliveira'],
    female: ['Dra. Maria Sousa', 'Dra. Teresa Rodrigues', 'Dra. Catarina Pereira', 'Dra. Inês Martins', 'Dra. Sofia Lopes'],
  },
};

const localeToRegion: Record<Locale, RegionCode> = {
  ru: 'ru', en: 'en', es: 'es', de: 'de', fr: 'fr', pt: 'pt',
};

// Detect female by original RU name
const isFemaleByName = (name: string): boolean => {
  const firstName = name.split(' ')[0];
  return firstName.endsWith('а') || firstName.endsWith('я');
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

  // Get auto-generated regional name for a doctor at a given locale
  // For RU: use the actual DB name (it's already Russian)
  const getAutoName = (doctor: Doctor, locale: Locale, doctorIndex: number): string => {
    if (locale === 'ru') return doctor.name;
    const female = isFemaleByName(doctor.name);
    const names = female ? REGIONAL_NAMES[locale].female : REGIONAL_NAMES[locale].male;
    return names[doctorIndex % names.length];
  };

  // Compute gender-specific index for each doctor to avoid photo collisions
  const getGenderIndex = (doctor: Doctor): number => {
    const female = isFemaleByName(doctor.name);
    let genderIdx = 0;
    for (const d of doctors) {
      if (d.id === doctor.id) break;
      if (isFemaleByName(d.name) === female) genderIdx++;
    }
    return genderIdx;
  };

  // Get auto-generated regional photo for a doctor at a given locale
  const getAutoPhoto = (doctor: Doctor, locale: Locale): string => {
    const female = isFemaleByName(doctor.name);
    const region = localeToRegion[locale];
    const genderIdx = getGenderIndex(doctor);
    return getRegionalDoctorPhoto(region, female, genderIdx);
  };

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
    const { data } = await supabase.from('doctor_localizations')
      .select('*')
      .eq('doctor_id', doctor.id);

    const locMap: Record<string, DoctorLocalization> = {};
    for (const locale of LOCALES) {
      const existing = data?.find((d) => d.locale === locale);
      locMap[locale] = existing
        ? { id: existing.id, doctor_id: existing.doctor_id, locale: existing.locale, name_override: existing.name_override, photo_url: existing.photo_url }
        : { doctor_id: doctor.id, locale, name_override: null, photo_url: null };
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
    const photoUrl = urlData.publicUrl + '?t=' + Date.now();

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
        await supabase.from('doctor_localizations')
          .update({ name_override: loc.name_override, photo_url: loc.photo_url })
          .eq('id', loc.id);
      } else if (hasData) {
        await supabase.from('doctor_localizations')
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

  // Get doctor index for photo/name generation (stable by sorted order)
  const getDoctorIndex = (doctorId: string): number => doctors.findIndex(d => d.id === doctorId);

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
                <Label>ФИО (базовое, RU)</Label>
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
        {doctors.map((doc) => {
          const ruPhoto = getAutoPhoto(doc, 'ru');
          return (
            <Card key={doc.id} className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl overflow-hidden bg-secondary flex-shrink-0">
                  <img src={ruPhoto} alt="" className="w-full h-full object-cover" />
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
          );
        })}
      </div>

      {/* Localization Dialog */}
      <Dialog open={!!locDialogDoctor} onOpenChange={(open) => !open && setLocDialogDoctor(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-sm">
              <Globe className="w-4 h-4" />
              Локализации · {locDialogDoctor?.name}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-1 max-h-[65vh] overflow-y-auto pr-1">
            {LOCALES.map(locale => {
              const loc = localizations[locale];
              if (!loc || !locDialogDoctor) return null;
              const idx = getDoctorIndex(locDialogDoctor.id);
              const autoName = getAutoName(locDialogDoctor, locale, idx);
              const autoPhoto = getAutoPhoto(locDialogDoctor, locale);
              const displayPhoto = loc.photo_url || autoPhoto;

              return (
                <div key={locale} className="flex items-center gap-2 py-1.5 border-b border-border/40 last:border-0">
                  {/* Locale tag */}
                  <span className="text-xs font-medium text-muted-foreground w-12 flex-shrink-0">
                    {LOCALE_LABELS[locale]}
                  </span>

                  {/* Photo — always visible (auto or custom) */}
                  <div className="flex-shrink-0 relative group">
                    <div className="w-9 h-9 rounded-lg overflow-hidden">
                      <img src={displayPhoto} alt="" className="w-full h-full object-cover" />
                    </div>
                    {/* Upload overlay */}
                    <button
                      onClick={() => loc.photo_url ? removePhoto(locale) : fileInputRefs.current[locale]?.click()}
                      disabled={uploadingLocale === locale}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-lg"
                    >
                      {uploadingLocale === locale ? (
                        <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin" />
                      ) : loc.photo_url ? (
                        <X className="w-3 h-3 text-white" />
                      ) : (
                        <Upload className="w-3 h-3 text-white" />
                      )}
                    </button>
                    {loc.photo_url && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary border border-background" title="Кастомное фото" />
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

                  {/* Name override — placeholder shows auto-generated name */}
                  <Input
                    placeholder={autoName}
                    value={loc.name_override || ''}
                    onChange={(e) => updateLocField(locale, 'name_override', e.target.value)}
                    className="h-8 text-xs flex-1"
                  />
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            <p className="text-[10px] text-muted-foreground">Пустые поля = авто-имена</p>
            <Button onClick={saveLocalizations} disabled={locSaving} size="sm">
              {locSaving ? 'Сохранение...' : 'Сохранить'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
