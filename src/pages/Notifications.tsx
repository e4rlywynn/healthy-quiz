import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Pill, Activity, Bell } from "lucide-react";
import { useTranslation } from "react-i18next";

const Notifications = () => {
  const { t } = useTranslation();

  const notifications = [
    {
      id: 1,
      type: "medicine",
      title: t("notifications.medicineReminder"),
      message: "Vitamin D",
      time: t("notifications.timeAgo.minutes", { count: 5 }),
      read: false,
    },
    {
      id: 2,
      type: "activity",
      title: t("notifications.activityGoal"),
      message: "8,000 / 10,000 steps",
      time: t("notifications.timeAgo.hours", { count: 1 }),
      read: false,
    },
    {
      id: 3,
      type: "system",
      title: t("notifications.appUpdate"),
      message: "New version available",
      time: t("notifications.timeAgo.yesterday"),
      read: true,
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case "medicine":
        return <Pill className="w-5 h-5 text-health-medicine" />;
      case "activity":
        return <Activity className="w-5 h-5 text-health-activity" />;
      default:
        return <Bell className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getIconBg = (type: string) => {
    switch (type) {
      case "medicine":
        return "bg-health-medicine-light";
      case "activity":
        return "bg-health-activity-light";
      default:
        return "bg-muted";
    }
  };

  return (
    <PageLayout title={t("notifications.title")}>
      <div className="space-y-3">
        {notifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">{t("notifications.empty")}</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <Card 
              key={notification.id} 
              className={`p-4 ${!notification.read ? 'bg-primary/5 border-primary/20' : ''}`}
            >
              <div className="flex gap-3">
                <div className={`w-10 h-10 rounded-full ${getIconBg(notification.type)} flex items-center justify-center shrink-0`}>
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium text-foreground text-sm">
                      {notification.title}
                    </h3>
                    {!notification.read && (
                      <span className="w-2 h-2 rounded-full bg-primary shrink-0 mt-1.5" />
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {notification.message}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {notification.time}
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
