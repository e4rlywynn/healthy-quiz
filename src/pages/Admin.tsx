import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '@/components/PageLayout';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAuth } from '@/hooks/useAuth';
import { Pill, Stethoscope, Users, MessageSquare, Shield, ClipboardList, FlaskConical, BarChart3, UserCog } from 'lucide-react';
import { AdminMedications } from '@/components/admin/AdminMedications';
import { AdminDoctors } from '@/components/admin/AdminDoctors';
import { AdminGroups } from '@/components/admin/AdminGroups';
import { AdminModeration } from '@/components/admin/AdminModeration';
import { AdminStatistics } from '@/components/admin/AdminStatistics';
import { AdminQuiz } from '@/components/admin/AdminQuiz';
import { AdminABTests } from '@/components/admin/AdminABTests';
import { AdminUsers } from '@/components/admin/AdminUsers';

const Admin = () => {
  const { isAdmin, loading, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
    if (!loading && user && !isAdmin) {
      navigate('/');
    }
  }, [loading, user, isAdmin, navigate]);

  if (loading) {
    return (
      <PageLayout title="Загрузка...">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </PageLayout>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <PageLayout title="Админ-панель">
      <div className="space-y-6">
        <Card className="p-4 bg-primary/5 border-primary/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium text-foreground">Администратор</p>
              <p className="text-sm text-muted-foreground">Полный доступ к управлению</p>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="abtests" className="w-full">
          {/* Row 1: Statistics */}
          <div className="mb-1">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 px-1">Статистика</p>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="abtests" className="text-xs">
                <FlaskConical className="w-4 h-4 mr-1" />
                A/B тесты
              </TabsTrigger>
              <TabsTrigger value="analytics" className="text-xs">
                <BarChart3 className="w-4 h-4 mr-1" />
                Аналитика
              </TabsTrigger>
            </TabsList>
          </div>
          {/* Row 2: Management */}
          <div>
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1 px-1">Управление</p>
            <TabsList className="grid w-full grid-cols-6">
              <TabsTrigger value="users" className="text-xs">
                <UserCog className="w-4 h-4 mr-1" />
                Юзеры
              </TabsTrigger>
              <TabsTrigger value="quiz" className="text-xs">
                <ClipboardList className="w-4 h-4 mr-1" />
                Квиз
              </TabsTrigger>
              <TabsTrigger value="medications" className="text-xs">
                <Pill className="w-4 h-4 mr-1" />
                Лек.
              </TabsTrigger>
              <TabsTrigger value="doctors" className="text-xs">
                <Stethoscope className="w-4 h-4 mr-1" />
                Врачи
              </TabsTrigger>
              <TabsTrigger value="groups" className="text-xs">
                <Users className="w-4 h-4 mr-1" />
                Группы
              </TabsTrigger>
              <TabsTrigger value="moderation" className="text-xs">
                <MessageSquare className="w-4 h-4 mr-1" />
                Посты
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="users" className="mt-4">
            <AdminUsers />
          </TabsContent>

          <TabsContent value="abtests" className="mt-4">
            <AdminABTests />
          </TabsContent>

          <TabsContent value="analytics" className="mt-4">
            <AdminStatistics />
          </TabsContent>

          <TabsContent value="quiz" className="mt-4">
            <AdminQuiz />
          </TabsContent>

          <TabsContent value="medications" className="mt-4">
            <AdminMedications />
          </TabsContent>

          <TabsContent value="doctors" className="mt-4">
            <AdminDoctors />
          </TabsContent>

          <TabsContent value="groups" className="mt-4">
            <AdminGroups />
          </TabsContent>

          <TabsContent value="moderation" className="mt-4">
            <AdminModeration />
          </TabsContent>
        </Tabs>
      </div>
    </PageLayout>
  );
};

export default Admin;
