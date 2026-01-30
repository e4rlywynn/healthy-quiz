import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Check, X, Eye, EyeOff, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

interface Post {
  id: string;
  content: string;
  is_approved: boolean | null;
  is_hidden: boolean | null;
  created_at: string;
  user_id: string;
  likes_count: number | null;
  comments_count: number | null;
}

export const AdminModeration = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'hidden'>('all');
  const { toast } = useToast();

  const fetchPosts = async () => {
    let query = supabase
      .from('community_posts')
      .select('*')
      .order('created_at', { ascending: false });

    if (filter === 'pending') {
      query = query.eq('is_approved', false);
    } else if (filter === 'hidden') {
      query = query.eq('is_hidden', true);
    }

    const { data, error } = await query;

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      setPosts(data || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchPosts();
  }, [filter]);

  const approvePost = async (id: string) => {
    const { error } = await supabase
      .from('community_posts')
      .update({ is_approved: true })
      .eq('id', id);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Успешно', description: 'Пост одобрен' });
      fetchPosts();
    }
  };

  const toggleHidden = async (id: string, currentHidden: boolean) => {
    const { error } = await supabase
      .from('community_posts')
      .update({ is_hidden: !currentHidden })
      .eq('id', id);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Успешно', description: currentHidden ? 'Пост показан' : 'Пост скрыт' });
      fetchPosts();
    }
  };

  const deletePost = async (id: string) => {
    const { error } = await supabase
      .from('community_posts')
      .delete()
      .eq('id', id);

    if (error) {
      toast({ title: 'Ошибка', description: error.message, variant: 'destructive' });
    } else {
      toast({ title: 'Успешно', description: 'Пост удален' });
      fetchPosts();
    }
  };

  if (loading) {
    return <div className="text-center py-8 text-muted-foreground">Загрузка...</div>;
  }

  return (
    <div className="space-y-4">
      <div className="flex gap-2 flex-wrap">
        <Button
          size="sm"
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
        >
          Все посты
        </Button>
        <Button
          size="sm"
          variant={filter === 'pending' ? 'default' : 'outline'}
          onClick={() => setFilter('pending')}
        >
          На модерации
        </Button>
        <Button
          size="sm"
          variant={filter === 'hidden' ? 'default' : 'outline'}
          onClick={() => setFilter('hidden')}
        >
          Скрытые
        </Button>
      </div>

      {posts.length === 0 ? (
        <p className="text-center py-8 text-muted-foreground">Нет постов</p>
      ) : (
        <div className="space-y-3">
          {posts.map((post) => (
            <Card key={post.id} className={`p-4 ${post.is_hidden ? 'opacity-50' : ''}`}>
              <div className="flex justify-between items-start mb-2">
                <div className="flex gap-2">
                  {!post.is_approved && (
                    <Badge variant="secondary" className="bg-yellow-500/10 text-yellow-600">
                      На модерации
                    </Badge>
                  )}
                  {post.is_hidden && (
                    <Badge variant="secondary" className="bg-red-500/10 text-red-600">
                      Скрыт
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  {format(new Date(post.created_at), 'd MMM, HH:mm', { locale: ru })}
                </span>
              </div>

              <p className="text-sm text-foreground mb-3 line-clamp-3">{post.content}</p>

              <div className="flex items-center justify-between">
                <div className="text-xs text-muted-foreground">
                  ❤️ {post.likes_count || 0} · 💬 {post.comments_count || 0}
                </div>

                <div className="flex gap-2">
                  {!post.is_approved && (
                    <Button size="sm" variant="outline" onClick={() => approvePost(post.id)}>
                      <Check className="w-4 h-4 mr-1" />
                      Одобрить
                    </Button>
                  )}
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => toggleHidden(post.id, post.is_hidden ?? false)}
                  >
                    {post.is_hidden ? (
                      <Eye className="w-4 h-4" />
                    ) : (
                      <EyeOff className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => deletePost(post.id)}
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
