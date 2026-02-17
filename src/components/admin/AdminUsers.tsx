import { useState, useEffect, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import {
  Search, RefreshCw, Crown, Ban, Trash2, Pencil, Users,
  ChevronLeft, ChevronRight, Shield, User as UserIcon
} from 'lucide-react';

interface AppUser {
  id: string;
  email: string | null;
  phone: string | null;
  created_at: string;
  last_sign_in_at: string | null;
  display_name: string | null;
  avatar_url: string | null;
  role: string;
  has_premium: boolean;
  subscription: {
    id: string;
    plan: string;
    status: string;
    expires_at: string;
  } | null;
}

type SortField = 'created_at' | 'email' | 'display_name';
type SortDir = 'asc' | 'desc';
type FilterPremium = 'all' | 'premium' | 'free';

export const AdminUsers = () => {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [sortField, setSortField] = useState<SortField>('created_at');
  const [sortDir, setSortDir] = useState<SortDir>('desc');
  const [filterPremium, setFilterPremium] = useState<FilterPremium>('all');

  // Dialogs
  const [editUser, setEditUser] = useState<AppUser | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [deleteUser, setDeleteUser] = useState<AppUser | null>(null);
  const [subUser, setSubUser] = useState<AppUser | null>(null);
  const [subPlan, setSubPlan] = useState('monthly');
  const [subDays, setSubDays] = useState('30');
  const [actionLoading, setActionLoading] = useState(false);

  const perPage = 50;

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const params = new URLSearchParams({
        action: 'list',
        page: page.toString(),
        perPage: perPage.toString(),
        search,
      });

      const res = await supabase.functions.invoke('admin-users', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: undefined,
      });

      // Use fetch directly for GET with query params
      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-users?${params}`;
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
      });

      const result = await response.json();
      if (result.error) throw new Error(result.error);

      setUsers(result.users || []);
      setTotal(result.total || 0);
    } catch (e: any) {
      console.error(e);
      toast({ title: 'Ошибка', description: e.message, variant: 'destructive' });
    }
    setLoading(false);
  }, [page, search]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const callAction = async (action: string, body: any) => {
    setActionLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-users?action=${action}`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });

      const result = await response.json();
      if (result.error) throw new Error(result.error);

      toast({ title: 'Готово' });
      fetchUsers();
    } catch (e: any) {
      toast({ title: 'Ошибка', description: e.message, variant: 'destructive' });
    }
    setActionLoading(false);
  };

  const handleEdit = () => {
    if (!editUser) return;
    callAction('update', { userId: editUser.id, displayName: editName, email: editEmail });
    setEditUser(null);
  };

  const handleDelete = () => {
    if (!deleteUser) return;
    callAction('delete', { userId: deleteUser.id });
    setDeleteUser(null);
  };

  const handleActivateSub = () => {
    if (!subUser) return;
    callAction('subscription', {
      userId: subUser.id,
      operation: 'activate',
      plan: subPlan,
      days: parseInt(subDays),
    });
    setSubUser(null);
  };

  const handleDeactivateSub = (user: AppUser) => {
    callAction('subscription', { userId: user.id, operation: 'deactivate' });
  };

  // Sort & filter
  const sorted = [...users]
    .filter((u) => {
      if (filterPremium === 'premium') return u.has_premium;
      if (filterPremium === 'free') return !u.has_premium;
      return true;
    })
    .sort((a, b) => {
      const valA = a[sortField] || '';
      const valB = b[sortField] || '';
      const cmp = String(valA).localeCompare(String(valB));
      return sortDir === 'asc' ? cmp : -cmp;
    });

  const formatDate = (d: string | null) => {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Users className="w-5 h-5" /> Пользователи
          <Badge variant="secondary" className="text-xs">{total}</Badge>
        </h2>
        <Button variant="ghost" size="sm" onClick={() => fetchUsers()}>
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Поиск по email, имени, телефону..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="pl-9 h-9 text-sm"
          />
        </div>
        <Select value={filterPremium} onValueChange={(v) => setFilterPremium(v as FilterPremium)}>
          <SelectTrigger className="w-[130px] h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Все</SelectItem>
            <SelectItem value="premium">Премиум</SelectItem>
            <SelectItem value="free">Бесплатные</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortField} onValueChange={(v) => setSortField(v as SortField)}>
          <SelectTrigger className="w-[130px] h-9 text-xs">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="created_at">По дате</SelectItem>
            <SelectItem value="email">По email</SelectItem>
            <SelectItem value="display_name">По имени</SelectItem>
          </SelectContent>
        </Select>
        <Button
          variant="outline"
          size="sm"
          className="h-9 text-xs px-3"
          onClick={() => setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))}
        >
          {sortDir === 'desc' ? '↓ Новые' : '↑ Старые'}
        </Button>
      </div>

      {/* Users list */}
      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
        </div>
      ) : sorted.length === 0 ? (
        <Card className="p-8 text-center text-muted-foreground">Пользователи не найдены</Card>
      ) : (
        <div className="space-y-2">
          {sorted.map((user) => (
            <Card key={user.id} className="p-3">
              <div className="flex items-start gap-3">
                {/* Avatar */}
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                  {user.avatar_url ? (
                    <img src={user.avatar_url} className="w-10 h-10 rounded-full object-cover" alt="" />
                  ) : (
                    <UserIcon className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-medium text-sm text-foreground truncate">
                      {user.display_name || 'Без имени'}
                    </span>
                    {user.role === 'admin' && (
                      <Badge variant="default" className="text-[10px] h-4 px-1.5">
                        <Shield className="w-3 h-3 mr-0.5" /> admin
                      </Badge>
                    )}
                    {user.has_premium ? (
                      <Badge className="text-[10px] h-4 px-1.5 bg-amber-500/20 text-amber-700 border-amber-500/30">
                        <Crown className="w-3 h-3 mr-0.5" /> Premium
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-[10px] h-4 px-1.5">Free</Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{user.email || user.phone || user.id.slice(0, 8)}</p>
                  <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
                    <span>Рег: {formatDate(user.created_at)}</span>
                    <span>Вход: {formatDate(user.last_sign_in_at)}</span>
                    {user.subscription && (
                      <span>До: {formatDate(user.subscription.expires_at)}</span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  {user.has_premium ? (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-amber-600"
                      title="Отключить премиум"
                      onClick={() => handleDeactivateSub(user)}
                    >
                      <Ban className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-amber-500"
                      title="Выдать премиум"
                      onClick={() => { setSubUser(user); setSubPlan('monthly'); setSubDays('30'); }}
                    >
                      <Crown className="w-4 h-4" />
                    </Button>
                  )}
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    title="Редактировать"
                    onClick={() => { setEditUser(user); setEditName(user.display_name || ''); setEditEmail(user.email || ''); }}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive"
                    title="Удалить"
                    onClick={() => setDeleteUser(user)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Pagination */}
      {total > perPage && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <span className="text-sm text-muted-foreground">Стр. {page}</span>
          <Button variant="outline" size="sm" disabled={sorted.length < perPage} onClick={() => setPage((p) => p + 1)}>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={!!editUser} onOpenChange={(o) => !o && setEditUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Редактировать пользователя</DialogTitle>
            <DialogDescription>Измените данные пользователя</DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-muted-foreground">Имя</label>
              <Input value={editName} onChange={(e) => setEditName(e.target.value)} />
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Email</label>
              <Input value={editEmail} onChange={(e) => setEditEmail(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditUser(null)}>Отмена</Button>
            <Button onClick={handleEdit} disabled={actionLoading}>Сохранить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Dialog */}
      <Dialog open={!!deleteUser} onOpenChange={(o) => !o && setDeleteUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Удалить пользователя?</DialogTitle>
            <DialogDescription>
              Аккаунт {deleteUser?.email || deleteUser?.display_name} будет удалён безвозвратно.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteUser(null)}>Отмена</Button>
            <Button variant="destructive" onClick={handleDelete} disabled={actionLoading}>Удалить</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Subscription Dialog */}
      <Dialog open={!!subUser} onOpenChange={(o) => !o && setSubUser(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Выдать премиум</DialogTitle>
            <DialogDescription>
              Активировать подписку для {subUser?.display_name || subUser?.email}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3">
            <div>
              <label className="text-sm text-muted-foreground">План</label>
              <Select value={subPlan} onValueChange={setSubPlan}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Месячный</SelectItem>
                  <SelectItem value="yearly">Годовой</SelectItem>
                  <SelectItem value="lifetime">Навсегда</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm text-muted-foreground">Дней</label>
              <Input type="number" value={subDays} onChange={(e) => setSubDays(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSubUser(null)}>Отмена</Button>
            <Button onClick={handleActivateSub} disabled={actionLoading}>Активировать</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};
