import { useState, useEffect, useCallback, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import {
  Search, RefreshCw, Crown, Ban, Trash2, Pencil, Users,
  ChevronLeft, ChevronRight, Shield, User as UserIcon,
  MessageCircle, Send, Stethoscope, X, History, ChevronDown
} from 'lucide-react';

interface TicketInfo {
  id: string;
  doctor_id: string;
  status: string;
  created_at: string;
  updated_at: string;
}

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
  open_tickets: TicketInfo[];
  closed_tickets: TicketInfo[];
}

interface TicketMessage {
  id: string;
  ticket_id: string;
  sender_role: string;
  content: string;
  created_at: string;
}

interface DoctorInfo {
  id: string;
  name: string;
  specialization_id: string | null;
}

type SortField = 'created_at' | 'email' | 'display_name';
type SortDir = 'asc' | 'desc';
type FilterPremium = 'all' | 'premium' | 'free';

// Simple cache
const usersCache = { data: [] as AppUser[], total: 0, key: '', ts: 0 };
const CACHE_TTL = 60_000; // 1 min

export const AdminUsers = () => {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [doctors, setDoctors] = useState<DoctorInfo[]>([]);
  const [specializations, setSpecializations] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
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

  // Ticket chat
  const [chatUser, setChatUser] = useState<AppUser | null>(null);
  const [ticketMessages, setTicketMessages] = useState<Record<string, TicketMessage[]>>({});
  const [replyText, setReplyText] = useState('');
  const [activeTicketId, setActiveTicketId] = useState<string | null>(null);
  const [sendingReply, setSendingReply] = useState(false);

  // Closed tickets history
  const [historyUser, setHistoryUser] = useState<AppUser | null>(null);
  const [historyMessages, setHistoryMessages] = useState<Record<string, TicketMessage[]>>({});
  const [activeHistoryTicketId, setActiveHistoryTicketId] = useState<string | null>(null);
  const [loadingHistory, setLoadingHistory] = useState(false);

  const perPage = 20;
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  // Debounce search
  useEffect(() => {
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 400);
    return () => clearTimeout(debounceRef.current);
  }, [search]);

  const fetchUsers = useCallback(async (skipCache = false) => {
    const cacheKey = `${page}-${debouncedSearch}`;
    if (!skipCache && usersCache.key === cacheKey && Date.now() - usersCache.ts < CACHE_TTL) {
      setUsers(usersCache.data);
      setTotal(usersCache.total);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      const params = new URLSearchParams({
        action: 'list',
        page: page.toString(),
        perPage: perPage.toString(),
        search: debouncedSearch,
      });

      const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-users?${params}`;
      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${session.access_token}`,
          apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
        },
      });

      const result = await response.json();
      if (result.error) throw new Error(result.error);

      const data = result.users || [];
      const total = result.total || 0;
      setUsers(data);
      setTotal(total);
      usersCache.data = data;
      usersCache.total = total;
      usersCache.key = cacheKey;
      usersCache.ts = Date.now();
    } catch (e: any) {
      console.error(e);
      toast({ title: 'Ошибка', description: e.message, variant: 'destructive' });
    }
    setLoading(false);
  }, [page, debouncedSearch]);

  const fetchDoctors = async () => {
    const [docsRes, specsRes] = await Promise.all([
      supabase.from('doctors').select('id, name, specialization_id'),
      supabase.from('specializations').select('id, name'),
    ]);
    if (docsRes.data) setDoctors(docsRes.data);
    if (specsRes.data) setSpecializations(specsRes.data);
  };

  useEffect(() => { fetchUsers(); }, [fetchUsers]);
  useEffect(() => { fetchDoctors(); }, []);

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
      return result;
    } catch (e: any) {
      toast({ title: 'Ошибка', description: e.message, variant: 'destructive' });
    } finally {
      setActionLoading(false);
    }
  };

  const handleEdit = () => {
    if (!editUser) return;
    callAction('update', { userId: editUser.id, displayName: editName, email: editEmail }).then(() => {
      toast({ title: 'Готово' });
      fetchUsers(true);
    });
    setEditUser(null);
  };

  const handleDelete = () => {
    if (!deleteUser) return;
    callAction('delete', { userId: deleteUser.id }).then(() => {
      toast({ title: 'Готово' });
      fetchUsers(true);
    });
    setDeleteUser(null);
  };

  const handleActivateSub = () => {
    if (!subUser) return;
    callAction('subscription', { userId: subUser.id, operation: 'activate', plan: subPlan, days: parseInt(subDays) }).then(() => {
      toast({ title: 'Готово' });
      fetchUsers(true);
    });
    setSubUser(null);
  };

  const handleDeactivateSub = (user: AppUser) => {
    callAction('subscription', { userId: user.id, operation: 'deactivate' }).then(() => {
      toast({ title: 'Готово' });
      fetchUsers(true);
    });
  };

  // Open ticket chat for a user
  const openTicketChat = async (user: AppUser) => {
    setChatUser(user);
    if (user.open_tickets.length > 0) {
      setActiveTicketId(user.open_tickets[0].id);
      // Load messages for all tickets
      const msgMap: Record<string, TicketMessage[]> = {};
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return;

      for (const ticket of user.open_tickets) {
        const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-users?action=ticket-messages&ticketId=${ticket.id}`;
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
            apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          },
        });
        const result = await response.json();
        msgMap[ticket.id] = result.messages || [];
      }
      setTicketMessages(msgMap);
    }
  };

  const handleSendReply = async () => {
    if (!activeTicketId || !replyText.trim()) return;
    setSendingReply(true);
    const result = await callAction('reply', { ticketId: activeTicketId, content: replyText.trim() });
    if (result?.success) {
      setReplyText('');
      // Reload messages
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-users?action=ticket-messages&ticketId=${activeTicketId}`;
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
            apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          },
        });
        const res = await response.json();
        setTicketMessages(prev => ({ ...prev, [activeTicketId]: res.messages || [] }));
      }
      toast({ title: 'Ответ отправлен' });
    }
    setSendingReply(false);
  };

  const handleCloseTicket = async (ticketId: string) => {
    await callAction('close-ticket', { ticketId });
    toast({ title: 'Тикет закрыт' });
    fetchUsers(true);
    setChatUser(null);
  };

  const getDoctorName = (doctorId: string) => {
    const doc = doctors.find(d => d.id === doctorId);
    return doc?.name || 'Врач';
  };

  // Open closed tickets history
  const openHistoryDialog = async (user: AppUser) => {
    setHistoryUser(user);
    setLoadingHistory(true);
    if (user.closed_tickets.length > 0) {
      setActiveHistoryTicketId(user.closed_tickets[0].id);
      const msgMap: Record<string, TicketMessage[]> = {};
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { setLoadingHistory(false); return; }

      for (const ticket of user.closed_tickets) {
        const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/admin-users?action=ticket-messages&ticketId=${ticket.id}`;
        const response = await fetch(url, {
          headers: {
            Authorization: `Bearer ${session.access_token}`,
            apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
          },
        });
        const result = await response.json();
        msgMap[ticket.id] = result.messages || [];
      }
      setHistoryMessages(msgMap);
    }
    setLoadingHistory(false);
  };

  const getDoctorSpec = (doctorId: string) => {
    const doc = doctors.find(d => d.id === doctorId);
    if (!doc?.specialization_id) return '';
    const spec = specializations.find(s => s.id === doc.specialization_id);
    return spec?.name || '';
  };

  // Sort & filter — users with open tickets float to top
  const sorted = [...users]
    .filter((u) => {
      if (filterPremium === 'premium') return u.has_premium;
      if (filterPremium === 'free') return !u.has_premium;
      return true;
    })
    .sort((a, b) => {
      // Users with tickets always first
      const aHas = a.open_tickets.length > 0 ? 1 : 0;
      const bHas = b.open_tickets.length > 0 ? 1 : 0;
      if (aHas !== bHas) return bHas - aHas;

      const valA = a[sortField] || '';
      const valB = b[sortField] || '';
      const cmp = String(valA).localeCompare(String(valB));
      return sortDir === 'asc' ? cmp : -cmp;
    });

  const formatDate = (d: string | null) => {
    if (!d) return '—';
    return new Date(d).toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' });
  };

  const formatTime = (d: string) => {
    return new Date(d).toLocaleString('ru-RU', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
          <Users className="w-5 h-5" /> Пользователи
          <Badge variant="secondary" className="text-xs">{total}</Badge>
        </h2>
        <Button variant="ghost" size="sm" onClick={() => fetchUsers(true)}>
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
            onChange={(e) => setSearch(e.target.value)}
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
            <Card key={user.id} className={`p-3 ${user.open_tickets.length > 0 ? 'border-primary/40 bg-primary/5' : ''}`}>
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
                    {user.open_tickets.length > 0 && (
                      <Badge
                        className="text-[10px] h-4 px-1.5 bg-primary/20 text-primary border-primary/30 cursor-pointer"
                        onClick={() => openTicketChat(user)}
                      >
                        <MessageCircle className="w-3 h-3 mr-0.5" />
                        {user.open_tickets.length} обращ.
                      </Badge>
                    )}
                    {user.closed_tickets.length > 0 && (
                      <Badge
                        variant="outline"
                        className="text-[10px] h-4 px-1.5 cursor-pointer text-muted-foreground"
                        onClick={() => openHistoryDialog(user)}
                      >
                        <History className="w-3 h-3 mr-0.5" />
                        {user.closed_tickets.length} архив
                      </Badge>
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
                  {/* Ticket doctor info */}
                  {user.open_tickets.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {user.open_tickets.map(t => (
                        <span key={t.id} className="text-[10px] text-primary">
                          → {getDoctorName(t.doctor_id)} ({getDoctorSpec(t.doctor_id)})
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  {user.open_tickets.length > 0 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-primary"
                      title="Ответить на обращение"
                      onClick={() => openTicketChat(user)}
                    >
                      <MessageCircle className="w-4 h-4" />
                    </Button>
                  )}
                  {user.closed_tickets.length > 0 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground"
                      title="История обращений"
                      onClick={() => openHistoryDialog(user)}
                    >
                      <History className="w-4 h-4" />
                    </Button>
                  )}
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

      {/* Ticket Chat Dialog */}
      <Dialog open={!!chatUser} onOpenChange={(o) => { if (!o) { setChatUser(null); setTicketMessages({}); setReplyText(''); } }}>
        <DialogContent className="max-w-lg max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MessageCircle className="w-5 h-5 text-primary" />
              Обращения: {chatUser?.display_name || chatUser?.email}
            </DialogTitle>
            <DialogDescription>
              Ответы отправляются от имени врача, к которому обратился пользователь
            </DialogDescription>
          </DialogHeader>

          {chatUser && chatUser.open_tickets.length > 0 && (
            <div className="flex-1 overflow-hidden flex flex-col">
              {/* Tabs for multiple doctors */}
              {chatUser.open_tickets.length > 1 ? (
                <Tabs
                  value={activeTicketId || chatUser.open_tickets[0].id}
                  onValueChange={(v) => { setActiveTicketId(v); setReplyText(''); }}
                  className="flex-1 flex flex-col overflow-hidden"
                >
                  <TabsList className="w-full">
                    {chatUser.open_tickets.map(t => (
                      <TabsTrigger key={t.id} value={t.id} className="text-xs flex-1">
                        <Stethoscope className="w-3 h-3 mr-1" />
                        {getDoctorName(t.doctor_id)}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {chatUser.open_tickets.map(t => (
                    <TabsContent key={t.id} value={t.id} className="flex-1 overflow-hidden flex flex-col mt-2">
                      <TicketChatView
                        ticket={t}
                        messages={ticketMessages[t.id] || []}
                        doctorName={getDoctorName(t.doctor_id)}
                        doctorSpec={getDoctorSpec(t.doctor_id)}
                        replyText={replyText}
                        setReplyText={setReplyText}
                        onSend={handleSendReply}
                        onClose={() => handleCloseTicket(t.id)}
                        sending={sendingReply}
                        formatTime={formatTime}
                      />
                    </TabsContent>
                  ))}
                </Tabs>
              ) : (
                <TicketChatView
                  ticket={chatUser.open_tickets[0]}
                  messages={ticketMessages[chatUser.open_tickets[0].id] || []}
                  doctorName={getDoctorName(chatUser.open_tickets[0].doctor_id)}
                  doctorSpec={getDoctorSpec(chatUser.open_tickets[0].doctor_id)}
                  replyText={replyText}
                  setReplyText={setReplyText}
                  onSend={handleSendReply}
                  onClose={() => handleCloseTicket(chatUser.open_tickets[0].id)}
                  sending={sendingReply}
                  formatTime={formatTime}
                />
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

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
                <SelectTrigger><SelectValue /></SelectTrigger>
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

      {/* Closed Tickets History Dialog */}
      <Dialog open={!!historyUser} onOpenChange={(o) => { if (!o) { setHistoryUser(null); setHistoryMessages({}); setActiveHistoryTicketId(null); } }}>
        <DialogContent className="max-w-lg max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <History className="w-5 h-5 text-muted-foreground" />
              История обращений: {historyUser?.display_name || historyUser?.email}
            </DialogTitle>
            <DialogDescription>
              Архив закрытых обращений пользователя ({historyUser?.closed_tickets.length || 0})
            </DialogDescription>
          </DialogHeader>

          {loadingHistory ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary" />
            </div>
          ) : historyUser && historyUser.closed_tickets.length > 0 ? (
            <div className="flex-1 overflow-hidden flex flex-col">
              {historyUser.closed_tickets.length > 1 ? (
                <Tabs
                  value={activeHistoryTicketId || historyUser.closed_tickets[0].id}
                  onValueChange={setActiveHistoryTicketId}
                  className="flex-1 flex flex-col overflow-hidden"
                >
                  <TabsList className="w-full flex-wrap h-auto gap-1 py-1">
                    {historyUser.closed_tickets.map((t, i) => (
                      <TabsTrigger key={t.id} value={t.id} className="text-xs">
                        <Stethoscope className="w-3 h-3 mr-1" />
                        {getDoctorName(t.doctor_id)} · {formatDate(t.updated_at)}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                  {historyUser.closed_tickets.map(t => (
                    <TabsContent key={t.id} value={t.id} className="flex-1 overflow-hidden flex flex-col mt-2">
                      <ClosedTicketView
                        ticket={t}
                        messages={historyMessages[t.id] || []}
                        doctorName={getDoctorName(t.doctor_id)}
                        doctorSpec={getDoctorSpec(t.doctor_id)}
                        formatTime={formatTime}
                        formatDate={formatDate}
                      />
                    </TabsContent>
                  ))}
                </Tabs>
              ) : (
                <ClosedTicketView
                  ticket={historyUser.closed_tickets[0]}
                  messages={historyMessages[historyUser.closed_tickets[0].id] || []}
                  doctorName={getDoctorName(historyUser.closed_tickets[0].doctor_id)}
                  doctorSpec={getDoctorSpec(historyUser.closed_tickets[0].doctor_id)}
                  formatTime={formatTime}
                  formatDate={formatDate}
                />
              )}
            </div>
          ) : (
            <p className="text-center text-sm text-muted-foreground py-8">Нет закрытых обращений</p>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Ticket chat sub-component
const TicketChatView = ({
  ticket, messages, doctorName, doctorSpec,
  replyText, setReplyText, onSend, onClose, sending, formatTime,
}: {
  ticket: TicketInfo;
  messages: TicketMessage[];
  doctorName: string;
  doctorSpec: string;
  replyText: string;
  setReplyText: (v: string) => void;
  onSend: () => void;
  onClose: () => void;
  sending: boolean;
  formatTime: (d: string) => string;
}) => (
  <div className="flex flex-col gap-2 overflow-hidden">
    {/* Doctor info bar */}
    <div className="flex items-center justify-between bg-muted/50 rounded-lg px-3 py-2">
      <div className="flex items-center gap-2">
        <Stethoscope className="w-4 h-4 text-primary" />
        <div>
          <p className="text-sm font-medium text-foreground">{doctorName}</p>
          <p className="text-[10px] text-muted-foreground">{doctorSpec}</p>
        </div>
      </div>
      <Button variant="outline" size="sm" className="text-xs h-7" onClick={onClose}>
        <X className="w-3 h-3 mr-1" /> Закрыть тикет
      </Button>
    </div>

    {/* Messages */}
    <ScrollArea className="flex-1 max-h-[300px]">
      <div className="space-y-2 p-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender_role === 'doctor' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-xl px-3 py-2 ${
                msg.sender_role === 'doctor'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-foreground'
              }`}
            >
              <p className="text-sm">{msg.content}</p>
              <p className={`text-[10px] mt-1 ${
                msg.sender_role === 'doctor' ? 'text-primary-foreground/60' : 'text-muted-foreground'
              }`}>
                {msg.sender_role === 'doctor' ? `${doctorName} · ` : 'Пользователь · '}
                {formatTime(msg.created_at)}
              </p>
            </div>
          </div>
        ))}
        {messages.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-4">Нет сообщений</p>
        )}
      </div>
    </ScrollArea>

    {/* Reply input */}
    <div className="flex gap-2">
      <Textarea
        placeholder={`Ответить от имени ${doctorName}...`}
        value={replyText}
        onChange={(e) => setReplyText(e.target.value)}
        className="min-h-[60px] flex-1 text-sm"
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            onSend();
          }
        }}
      />
      <Button
        size="icon"
        className="h-[60px] w-10"
        onClick={onSend}
        disabled={!replyText.trim() || sending}
      >
        <Send className="w-4 h-4" />
      </Button>
    </div>
  </div>
);

// Read-only view for closed tickets
const ClosedTicketView = ({
  ticket, messages, doctorName, doctorSpec, formatTime, formatDate,
}: {
  ticket: TicketInfo;
  messages: TicketMessage[];
  doctorName: string;
  doctorSpec: string;
  formatTime: (d: string) => string;
  formatDate: (d: string | null) => string;
}) => (
  <div className="flex flex-col gap-2 overflow-hidden">
    <div className="flex items-center justify-between bg-muted/50 rounded-lg px-3 py-2">
      <div className="flex items-center gap-2">
        <Stethoscope className="w-4 h-4 text-muted-foreground" />
        <div>
          <p className="text-sm font-medium text-foreground">{doctorName}</p>
          <p className="text-[10px] text-muted-foreground">{doctorSpec}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Badge variant="outline" className="text-[10px] h-5">
          Закрыт {formatDate(ticket.updated_at)}
        </Badge>
      </div>
    </div>

    <ScrollArea className="flex-1 max-h-[350px]">
      <div className="space-y-2 p-1">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender_role === 'doctor' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-xl px-3 py-2 ${
                msg.sender_role === 'doctor'
                  ? 'bg-primary/80 text-primary-foreground'
                  : 'bg-muted text-foreground'
              }`}
            >
              <p className="text-sm">{msg.content}</p>
              <p className={`text-[10px] mt-1 ${
                msg.sender_role === 'doctor' ? 'text-primary-foreground/60' : 'text-muted-foreground'
              }`}>
                {msg.sender_role === 'doctor' ? `${doctorName} · ` : 'Пользователь · '}
                {formatTime(msg.created_at)}
              </p>
            </div>
          </div>
        ))}
        {messages.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-4">Нет сообщений</p>
        )}
      </div>
    </ScrollArea>
  </div>
);
