import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { 
  Users, 
  MessageCircle, 
  Heart,
  Search,
  Plus,
  User,
  Send,
  Crown,
  Lock
} from "lucide-react";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

interface Group {
  id: string;
  name: string;
  description: string | null;
  icon: string | null;
  members_count: number | null;
}

interface Post {
  id: string;
  content: string;
  likes_count: number | null;
  comments_count: number | null;
  created_at: string;
  user_id: string;
  group_id: string | null;
}

interface Membership {
  group_id: string;
}

const Community = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [groups, setGroups] = useState<Group[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [myMemberships, setMyMemberships] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPostDialogOpen, setIsPostDialogOpen] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [hasSubscription, setHasSubscription] = useState(false);
  const [likedPosts, setLikedPosts] = useState<string[]>([]);

  const fetchData = async () => {
    const [groupsRes, postsRes] = await Promise.all([
      supabase.from('community_groups').select('*').eq('is_active', true).order('members_count', { ascending: false }),
      supabase.from('community_posts').select('*').eq('is_approved', true).eq('is_hidden', false).order('created_at', { ascending: false }).limit(20)
    ]);

    if (groupsRes.data) setGroups(groupsRes.data);
    if (postsRes.data) setPosts(postsRes.data);

    if (user) {
      const [membershipsRes, likesRes] = await Promise.all([
        supabase.from('group_memberships').select('group_id').eq('user_id', user.id),
        supabase.from('post_likes').select('post_id').eq('user_id', user.id)
      ]);
      if (membershipsRes.data) setMyMemberships(membershipsRes.data.map(m => m.group_id));
      if (likesRes.data) setLikedPosts(likesRes.data.map(l => l.post_id));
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
    checkSubscription();
  }, [user]);

  const handleOpenPostDialog = () => {
    if (!user) {
      toast({ title: 'Войдите в систему', variant: 'destructive' });
      return;
    }

    if (!hasSubscription) {
      navigate('/paywall');
      return;
    }

    setIsPostDialogOpen(true);
  };

  const handleJoinGroup = async (groupId: string) => {
    if (!user) {
      toast({ title: 'Войдите в систему', variant: 'destructive' });
      return;
    }

    if (myMemberships.includes(groupId)) {
      // Leave group
      const { error } = await supabase.from('group_memberships').delete()
        .eq('user_id', user.id).eq('group_id', groupId);
      
      if (!error) {
        setMyMemberships(prev => prev.filter(id => id !== groupId));
        toast({ title: 'Вы вышли из группы' });
        fetchData();
      }
    } else {
      // Join group
      const { error } = await supabase.from('group_memberships').insert([{
        user_id: user.id,
        group_id: groupId
      }]);
      
      if (error) {
        toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
      } else {
        setMyMemberships(prev => [...prev, groupId]);
        toast({ title: 'Вы вступили в группу!' });
        fetchData();
      }
    }
  };

  const handleCreatePost = async () => {
    if (!user) {
      toast({ title: 'Войдите в систему', variant: 'destructive' });
      return;
    }

    if (!newPostContent.trim()) {
      toast({ title: 'Введите текст поста', variant: 'destructive' });
      return;
    }

    const { error } = await supabase.from('community_posts').insert([{
      user_id: user.id,
      content: newPostContent.trim(),
      is_approved: true
    }]);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Опубликовано!', description: 'Ваш пост добавлен в ленту' });
      setNewPostContent('');
      setIsPostDialogOpen(false);
      fetchData();
    }
  };

  const handleLikePost = async (postId: string) => {
    if (!user) {
      toast({ title: 'Войдите в систему', variant: 'destructive' });
      return;
    }

    if (likedPosts.includes(postId)) {
      // Unlike
      await supabase.from('post_likes').delete()
        .eq('user_id', user.id).eq('post_id', postId);
      setLikedPosts(prev => prev.filter(id => id !== postId));
      
      // Update count
      const post = posts.find(p => p.id === postId);
      if (post) {
        await supabase.from('community_posts').update({ 
          likes_count: Math.max(0, (post.likes_count || 0) - 1) 
        }).eq('id', postId);
      }
    } else {
      // Like
      await supabase.from('post_likes').insert([{
        user_id: user.id,
        post_id: postId
      }]);
      setLikedPosts(prev => [...prev, postId]);
      
      // Update count
      const post = posts.find(p => p.id === postId);
      if (post) {
        await supabase.from('community_posts').update({ 
          likes_count: (post.likes_count || 0) + 1 
        }).eq('id', postId);
      }
    }
    
    fetchData();
  };

  const myGroups = groups.filter(g => myMemberships.includes(g.id));
  const otherGroups = groups.filter(g => !myMemberships.includes(g.id));

  if (loading) {
    return (
      <PageLayout title="Комьюнити">
        <div className="flex justify-center h-64 items-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"/>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout title="Комьюнити">
      <div className="space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Поиск по сообществу" 
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* My Groups */}
        {myGroups.length > 0 && (
          <div>
            <h3 className="font-display font-semibold text-foreground mb-3 px-1">Мои группы</h3>
            <div className="flex gap-3 overflow-x-auto pb-2">
              {myGroups.map((group) => (
                <Card key={group.id} className="p-4 min-w-[140px] text-center flex-shrink-0 border-primary/30">
                  <span className="text-3xl mb-2 block">{group.icon}</span>
                  <p className="font-medium text-foreground text-sm mb-1">{group.name}</p>
                  <p className="text-xs text-muted-foreground">{group.members_count} участников</p>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Feed */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Лента</h3>
            <Dialog open={isPostDialogOpen} onOpenChange={setIsPostDialogOpen}>
              {hasSubscription ? (
                <Button 
                  size="sm" 
                  className="bg-health-community hover:bg-health-community/90"
                  onClick={handleOpenPostDialog}
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Написать
                </Button>
              ) : (
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 hover:from-yellow-600 hover:via-orange-600 hover:to-red-600 text-white"
                  onClick={handleOpenPostDialog}
                >
                  <Crown className="w-4 h-4 mr-1" />
                Написать
                </Button>
              )}
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Новый пост</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <Textarea
                    placeholder="Поделитесь своими мыслями..."
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    rows={4}
                  />
                  <Button onClick={handleCreatePost} className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    Опубликовать
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
          
          {posts.length === 0 ? (
            <Card className="p-6 text-center">
              <MessageCircle className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground">Пока нет постов</p>
              <p className="text-sm text-muted-foreground">Будьте первым!</p>
            </Card>
          ) : (
            <div className="space-y-4">
              {posts.map((post) => (
                <Card key={post.id} className="p-4">
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-medium text-foreground text-sm">Пользователь</span>
                        <span className="text-xs text-muted-foreground">·</span>
                        <span className="text-xs text-muted-foreground">
                          {format(new Date(post.created_at), 'd MMM, HH:mm', { locale: ru })}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-sm text-foreground mb-4 leading-relaxed">
                    {post.content}
                  </p>
                  
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => handleLikePost(post.id)}
                      className={`flex items-center gap-1.5 text-sm ${
                        likedPosts.includes(post.id) ? "text-health-medicine" : "text-muted-foreground"
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${likedPosts.includes(post.id) ? "fill-current" : ""}`} />
                      {post.likes_count || 0}
                    </button>
                    <button className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MessageCircle className="w-4 h-4" />
                      {post.comments_count || 0}
                    </button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Available Groups */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Группы</h3>
          <Card className="divide-y divide-border">
            {groups.map((group) => {
              const isMember = myMemberships.includes(group.id);
              return (
                <div key={group.id} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{group.icon}</span>
                    <div>
                      <p className="font-medium text-foreground text-sm">{group.name}</p>
                      <p className="text-xs text-muted-foreground">
                        <Users className="w-3 h-3 inline mr-1" />
                        {group.members_count} участников
                      </p>
                    </div>
                  </div>
                  <Button 
                    size="sm" 
                    variant={isMember ? "secondary" : "outline"}
                    onClick={() => handleJoinGroup(group.id)}
                  >
                    {isMember ? 'Участник' : 'Вступить'}
                  </Button>
                </div>
              );
            })}
          </Card>
        </div>
      </div>
    </PageLayout>
  );
};

export default Community;
