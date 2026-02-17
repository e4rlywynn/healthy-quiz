import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Pill, Activity, Bell, Droplets, Footprints, Apple, Dumbbell, Stethoscope } from "lucide-react";

interface AppNotification {
  id: number | string;
  type: string;
  activityType?: string;
  title: string;
  message: string;
  icon?: string;
  time: string;
  read: boolean;
}

const Notifications = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  useEffect(() => {
    const loadNotifications = () => {
      const stored = localStorage.getItem('app_notifications');
      if (stored) {
        try {
          setNotifications(JSON.parse(stored));
        } catch (e) {
          console.error('Failed to parse notifications', e);
        }
      }
    };

    loadNotifications();

    const handleNewNotification = () => loadNotifications();
    window.addEventListener('new-notification', handleNewNotification);
    return () => window.removeEventListener('new-notification', handleNewNotification);
  }, []);

  // Load doctor replies from tickets
  const [doctorReplies, setDoctorReplies] = useState<AppNotification[]>([]);

  useEffect(() => {
    if (!user) return;

    const loadDoctorReplies = async () => {
      // Get user's tickets
      const { data: tickets } = await supabase
        .from('tickets')
        .select('id, doctor_id')
        .eq('user_id', user.id);

      if (!tickets || tickets.length === 0) return;

      // Get doctor names
      const doctorIds = [...new Set(tickets.map(t => t.doctor_id))];
      const { data: doctors } = await supabase
        .from('doctors')
        .select('id, name')
        .in('id', doctorIds);

      const doctorMap = new Map((doctors || []).map(d => [d.id, d.name]));

      // Get doctor messages
      const ticketIds = tickets.map(t => t.id);
      const { data: messages } = await supabase
        .from('ticket_messages')
        .select('id, ticket_id, content, created_at, sender_role')
        .in('ticket_id', ticketIds)
        .eq('sender_role', 'doctor')
        .order('created_at', { ascending: false })
        .limit(20);

      if (!messages) return;

      const replies: AppNotification[] = messages.map(msg => {
        const ticket = tickets.find(t => t.id === msg.ticket_id);
        const doctorName = ticket ? (doctorMap.get(ticket.doctor_id) || 'Врач') : 'Врач';
        return {
          id: msg.id,
          type: 'doctor_reply',
          title: `${t('notifications.doctorReply', { defaultValue: 'Ответ врача' })}: ${doctorName}`,
          message: msg.content,
          time: msg.created_at,
          read: false,
        };
      });

      setDoctorReplies(replies);
    };

    loadDoctorReplies();
  }, [user, t]);

  const defaultNotifications: AppNotification[] = [
    {
      id: 1,
      type: "medicine",
      title: t("notifications.medicineReminder"),
      message: "Vitamin D",
      time: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
      read: false,
    },
    {
      id: 2,
      type: "activity",
      title: t("notifications.activityGoal"),
      message: "8,000 / 10,000 steps",
      time: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
      read: false,
    },
    {
      id: 3,
      type: "system",
      title: t("notifications.appUpdate"),
      message: "New version available",
      time: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      read: true,
    },
  ];

  // Merge doctor replies on top, then regular notifications
  const allNotifications = [
    ...doctorReplies,
    ...(notifications.length > 0 ? notifications : defaultNotifications),
  ];

  const getIcon = (notification: AppNotification) => {
    if (notification.type === 'doctor_reply') {
      return <Stethoscope className="w-5 h-5 text-primary" />;
    }
    if (notification.activityType) {
      switch (notification.activityType) {
        case 'water': return <Droplets className="w-5 h-5 text-blue-500" />;
        case 'walk': return <Footprints className="w-5 h-5 text-green-500" />;
        case 'calories': return <Apple className="w-5 h-5 text-orange-500" />;
        case 'exercise': return <Dumbbell className="w-5 h-5 text-purple-500" />;
        case 'medication': return <Pill className="w-5 h-5 text-blue-600" />;
        case 'plan': return <Bell className="w-5 h-5 text-primary" />;
      }
    }
    switch (notification.type) {
      case "medicine": return <Pill className="w-5 h-5 text-health-medicine" />;
      case "activity": return <Activity className="w-5 h-5 text-health-activity" />;
      case "plan":
      case "plan_reminder": return <Bell className="w-5 h-5 text-primary" />;
      default: return <Bell className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getIconBg = (notification: AppNotification) => {
    if (notification.type === 'doctor_reply') return "bg-primary/10";
    if (notification.activityType) {
      switch (notification.activityType) {
        case 'water': return "bg-blue-500/10";
        case 'walk': return "bg-green-500/10";
        case 'calories': return "bg-orange-500/10";
        case 'exercise': return "bg-purple-500/10";
        case 'medication': return "bg-blue-600/10";
        case 'plan': return "bg-primary/10";
      }
    }
    switch (notification.type) {
      case "medicine": return "bg-health-medicine-light";
      case "activity": return "bg-health-activity-light";
      case "plan":
      case "plan_reminder": return "bg-primary/10";
      default: return "bg-muted";
    }
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);

    if (diffMins < 60) {
      return t("notifications.timeAgo.minutes", { count: diffMins || 1 });
    } else if (diffHours < 24) {
      return t("notifications.timeAgo.hours", { count: diffHours });
    } else {
      return t("notifications.timeAgo.yesterday");
    }
  };

  const markAsRead = (id: number | string) => {
    const updated = notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    );
    setNotifications(updated);
    localStorage.setItem('app_notifications', JSON.stringify(updated));
  };

  return (
    <PageLayout title={t("notifications.title")}>
      <div className="space-y-3">
        {allNotifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">{t("notifications.empty")}</p>
          </div>
        ) : (
          allNotifications.map((notification) => (
            <Card 
              key={notification.id} 
              className={`p-4 cursor-pointer transition-colors ${
                notification.type === 'doctor_reply' ? 'bg-primary/5 border-primary/20' :
                !notification.read ? 'bg-primary/5 border-primary/20' : ''
              }`}
              onClick={() => markAsRead(notification.id)}
            >
              <div className="flex gap-3">
                <div className={`w-10 h-10 rounded-full ${getIconBg(notification)} flex items-center justify-center shrink-0`}>
                  {notification.icon ? (
                    <span className="text-xl">{notification.icon}</span>
                  ) : (
                    getIcon(notification)
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium text-foreground text-sm">
                      {notification.title}
                    </h3>
                    {(!notification.read || notification.type === 'doctor_reply') && (
                      <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {notification.message}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatTime(notification.time)}
                  </p>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>
    </PageLayout>
  );
};

export default Notifications;
