import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { 
  Bell, 
  Moon, 
  Globe, 
  Lock, 
  Smartphone,
  ChevronRight 
} from "lucide-react";
import { useState } from "react";

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [medicineReminders, setMedicineReminders] = useState(true);
  const [activityReminders, setActivityReminders] = useState(false);

  return (
    <PageLayout title="Настройки">
      <div className="space-y-6">
        {/* Notifications */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Уведомления</h3>
          <Card className="divide-y divide-border">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">Push-уведомления</span>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5" />
                <span className="text-foreground">Напоминания о лекарствах</span>
              </div>
              <Switch checked={medicineReminders} onCheckedChange={setMedicineReminders} />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5" />
                <span className="text-foreground">Напоминания об активности</span>
              </div>
              <Switch checked={activityReminders} onCheckedChange={setActivityReminders} />
            </div>
          </Card>
        </div>

        {/* Appearance */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Внешний вид</h3>
          <Card className="divide-y divide-border">
            <button className="w-full p-4 flex items-center justify-between text-left">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">Тема оформления</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-sm">Системная</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
            <button className="w-full p-4 flex items-center justify-between text-left">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">Язык</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <span className="text-sm">Русский</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          </Card>
        </div>

        {/* Privacy */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Конфиденциальность</h3>
          <Card className="divide-y divide-border">
            <button className="w-full p-4 flex items-center justify-between text-left">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">Безопасность</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            <button className="w-full p-4 flex items-center justify-between text-left">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">Разрешения приложения</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </Card>
        </div>

        {/* App version */}
        <div className="text-center pt-4">
          <p className="text-sm text-muted-foreground">Версия приложения: 1.0.0</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Settings;
