import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { 
  Bell, 
  Moon, 
  Sun,
  Monitor,
  Globe, 
  Lock, 
  Smartphone,
  ChevronRight 
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [medicineReminders, setMedicineReminders] = useState(true);
  const [activityReminders, setActivityReminders] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <PageLayout title="Настройки">
      <div className="space-y-6">
        {/* Theme */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Тема оформления</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setTheme("light")}
              className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${
                theme === "light" 
                  ? "border-primary bg-primary/5" 
                  : "border-border bg-card hover:border-muted-foreground/30"
              }`}
            >
              <Sun className={`w-6 h-6 ${theme === "light" ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-sm font-medium ${theme === "light" ? "text-primary" : "text-muted-foreground"}`}>
                Светлая
              </span>
            </button>
            <button
              onClick={() => setTheme("dark")}
              className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${
                theme === "dark" 
                  ? "border-primary bg-primary/5" 
                  : "border-border bg-card hover:border-muted-foreground/30"
              }`}
            >
              <Moon className={`w-6 h-6 ${theme === "dark" ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-sm font-medium ${theme === "dark" ? "text-primary" : "text-muted-foreground"}`}>
                Тёмная
              </span>
            </button>
            <button
              onClick={() => setTheme("system")}
              className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${
                theme === "system" 
                  ? "border-primary bg-primary/5" 
                  : "border-border bg-card hover:border-muted-foreground/30"
              }`}
            >
              <Monitor className={`w-6 h-6 ${theme === "system" ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-sm font-medium ${theme === "system" ? "text-primary" : "text-muted-foreground"}`}>
                Система
              </span>
            </button>
          </div>
        </div>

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

        {/* Other settings */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">Дополнительно</h3>
          <Card className="divide-y divide-border">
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
