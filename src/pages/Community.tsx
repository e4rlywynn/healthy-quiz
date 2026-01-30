import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Users, 
  MessageCircle, 
  Heart,
  Share2,
  Search,
  Plus,
  TrendingUp,
  Award,
  User,
  ChevronRight,
  Bookmark
} from "lucide-react";

const groups = [
  { name: "Здоровый сон", members: 1234, icon: "😴", joined: true },
  { name: "Без стресса", members: 892, icon: "🧘", joined: true },
  { name: "Правильное питание", members: 2156, icon: "🥗", joined: false },
  { name: "Бросаем курить", members: 567, icon: "🚭", joined: false },
];

const posts = [
  {
    id: 1,
    author: "Анна М.",
    avatar: null,
    group: "Здоровый сон",
    time: "2 часа назад",
    content: "Ребята, попробовала совет с книгой перед сном вместо телефона — реально работает! Уже неделю засыпаю за 15 минут 🙌",
    likes: 45,
    comments: 12,
    liked: true,
    saved: false,
  },
  {
    id: 2,
    author: "Дмитрий К.",
    avatar: null,
    group: "Без стресса",
    time: "5 часов назад",
    content: "Делюсь техникой дыхания 4-7-8: вдох 4 сек, задержка 7 сек, выдох 8 сек. Помогает успокоиться перед важными встречами. Кто пробовал?",
    likes: 78,
    comments: 23,
    liked: false,
    saved: true,
  },
  {
    id: 3,
    author: "Елена В.",
    avatar: null,
    group: "Здоровый сон",
    time: "Вчера",
    content: "30 дней без кофеина после 14:00! Сон стал глубже, утром просыпаюсь отдохнувшей. Сложно было первые 5 дней, потом привыкла ☕️❌",
    likes: 124,
    comments: 34,
    liked: true,
    saved: false,
  },
];

const challenges = [
  { 
    name: "7 дней осознанности", 
    participants: 342, 
    daysLeft: 3,
    progress: 60,
    joined: true,
  },
  { 
    name: "10К шагов каждый день", 
    participants: 1205, 
    daysLeft: 14,
    progress: 0,
    joined: false,
  },
];

const topContributors = [
  { name: "Мария С.", points: 2450, badge: "🏆" },
  { name: "Алексей Д.", points: 2180, badge: "🥈" },
  { name: "Ольга К.", points: 1920, badge: "🥉" },
];

const Community = () => {
  return (
    <PageLayout title="Комьюнити">
      <div className="space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Поиск по сообществу" 
            className="pl-10"
          />
        </div>

        {/* My Groups */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Мои группы</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              Все группы
            </Button>
          </div>
          
          <div className="flex gap-3 overflow-x-auto pb-2">
            {groups.filter(g => g.joined).map((group) => (
              <Card key={group.name} className="p-4 min-w-[140px] text-center flex-shrink-0">
                <span className="text-3xl mb-2 block">{group.icon}</span>
                <p className="font-medium text-foreground text-sm mb-1">{group.name}</p>
                <p className="text-xs text-muted-foreground">{group.members.toLocaleString()} участников</p>
              </Card>
            ))}
            <Card className="p-4 min-w-[140px] flex flex-col items-center justify-center border-dashed cursor-pointer hover:border-primary/50 transition-colors">
              <Plus className="w-8 h-8 text-muted-foreground mb-2" />
              <p className="text-sm text-muted-foreground">Найти группу</p>
            </Card>
          </div>
        </div>

        {/* Active Challenges */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Челленджи</h3>
            <Button variant="ghost" size="sm" className="text-primary">
              Все
            </Button>
          </div>
          
          <div className="space-y-3">
            {challenges.map((challenge, idx) => (
              <Card key={idx} className={`p-4 ${challenge.joined ? "border-health-activity/30 bg-health-activity/5" : ""}`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Award className={`w-5 h-5 ${challenge.joined ? "text-health-activity" : "text-muted-foreground"}`} />
                    <h4 className="font-medium text-foreground text-sm">{challenge.name}</h4>
                  </div>
                  {challenge.joined ? (
                    <Badge variant="secondary" className="bg-health-activity/10 text-health-activity">
                      Участвую
                    </Badge>
                  ) : (
                    <Button size="sm" variant="outline">Участвовать</Button>
                  )}
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {challenge.participants}
                  </div>
                  <span>Осталось {challenge.daysLeft} дней</span>
                </div>
                {challenge.joined && (
                  <div className="mt-3">
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-health-activity rounded-full transition-all"
                        style={{ width: `${challenge.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Feed */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="font-display font-semibold text-foreground">Лента</h3>
            <Button size="sm" className="bg-health-community hover:bg-health-community/90">
              <Plus className="w-4 h-4 mr-1" />
              Написать
            </Button>
          </div>
          
          <div className="space-y-4">
            {posts.map((post) => (
              <Card key={post.id} className="p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-medium text-foreground text-sm">{post.author}</span>
                      <span className="text-xs text-muted-foreground">·</span>
                      <span className="text-xs text-muted-foreground">{post.time}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {post.group}
                    </Badge>
                  </div>
                </div>
                
                <p className="text-sm text-foreground mb-4 leading-relaxed">
                  {post.content}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button className={`flex items-center gap-1.5 text-sm ${post.liked ? "text-health-medicine" : "text-muted-foreground"}`}>
                      <Heart className={`w-4 h-4 ${post.liked ? "fill-current" : ""}`} />
                      {post.likes}
                    </button>
                    <button className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MessageCircle className="w-4 h-4" />
                      {post.comments}
                    </button>
                    <button className="flex items-center gap-1.5 text-sm text-muted-foreground">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                  <button className={`${post.saved ? "text-health-mood" : "text-muted-foreground"}`}>
                    <Bookmark className={`w-4 h-4 ${post.saved ? "fill-current" : ""}`} />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Top Contributors */}
        <Card className="p-4">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-health-mood" />
            <h3 className="font-display font-semibold text-foreground">Топ участников</h3>
          </div>
          
          <div className="space-y-3">
            {topContributors.map((user, idx) => (
              <div key={idx} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{user.badge}</span>
                  <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <span className="font-medium text-foreground text-sm">{user.name}</span>
                </div>
                <span className="text-sm text-muted-foreground">{user.points.toLocaleString()} pts</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Suggested Groups */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Рекомендуемые группы</h3>
          <Card className="divide-y divide-border">
            {groups.filter(g => !g.joined).map((group) => (
              <div key={group.name} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{group.icon}</span>
                  <div>
                    <p className="font-medium text-foreground text-sm">{group.name}</p>
                    <p className="text-xs text-muted-foreground">{group.members.toLocaleString()} участников</p>
                  </div>
                </div>
                <Button size="sm" variant="outline">Вступить</Button>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </PageLayout>
  );
};

export default Community;
