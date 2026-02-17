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
  ChevronRight,
  Check,
  LayoutGrid,
  CircleDot,
  Layers,
  LayoutDashboard,
} from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { useHomeLayout, type HomeLayout } from "@/hooks/useHomeLayout";
import { useTranslation } from "react-i18next";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const languages = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский' }
];

const layoutOptions: { value: HomeLayout; labelKey: string; icon: React.ElementType }[] = [
  { value: "classic", labelKey: "settings.layoutClassic", icon: LayoutGrid },
  { value: "dashboard", labelKey: "settings.layoutDashboard", icon: CircleDot },
  { value: "feed", labelKey: "settings.layoutFeed", icon: Layers },
  { value: "bento", labelKey: "settings.layoutBento", icon: LayoutDashboard },
];

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [medicineReminders, setMedicineReminders] = useState(true);
  const [activityReminders, setActivityReminders] = useState(false);
  const { theme, setTheme } = useTheme();
  const { layout, setLayout } = useHomeLayout();
  const { t, i18n } = useTranslation();

  const currentLanguage = languages.find(l => l.code === i18n.language) || languages[0];

  const changeLanguage = (langCode: string) => {
    i18n.changeLanguage(langCode);
    localStorage.setItem('language', langCode);
  };

  return (
    <PageLayout title={t("settings.title")}>
      <div className="space-y-6">
        {/* Home Layout */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">
            {t("settings.homeLayout", "Вид главного экрана")}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {layoutOptions.map((opt) => {
              const Icon = opt.icon;
              const isActive = layout === opt.value;
              return (
                <button
                  key={opt.value}
                  onClick={() => setLayout(opt.value)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${
                    isActive
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-muted-foreground/30"
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
                  <span className={`text-xs font-medium text-center leading-tight ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                    {t(opt.labelKey, opt.value === "classic" ? "Классический" : opt.value === "dashboard" ? "Dashboard" : opt.value === "feed" ? "Feed" : "Bento")}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Theme */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">{t("settings.theme")}</h3>
          <div className="flex gap-2">
            <button onClick={() => setTheme("light")} className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${theme === "light" ? "border-primary bg-primary/5" : "border-border bg-card hover:border-muted-foreground/30"}`}>
              <Sun className={`w-6 h-6 ${theme === "light" ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-sm font-medium ${theme === "light" ? "text-primary" : "text-muted-foreground"}`}>{t("settings.themeLight")}</span>
            </button>
            <button onClick={() => setTheme("dark")} className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${theme === "dark" ? "border-primary bg-primary/5" : "border-border bg-card hover:border-muted-foreground/30"}`}>
              <Moon className={`w-6 h-6 ${theme === "dark" ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-sm font-medium ${theme === "dark" ? "text-primary" : "text-muted-foreground"}`}>{t("settings.themeDark")}</span>
            </button>
            <button onClick={() => setTheme("system")} className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${theme === "system" ? "border-primary bg-primary/5" : "border-border bg-card hover:border-muted-foreground/30"}`}>
              <Monitor className={`w-6 h-6 ${theme === "system" ? "text-primary" : "text-muted-foreground"}`} />
              <span className={`text-sm font-medium ${theme === "system" ? "text-primary" : "text-muted-foreground"}`}>{t("settings.themeSystem")}</span>
            </button>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">{t("settings.notifications")}</h3>
          <Card className="divide-y divide-border">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{t("settings.pushNotifications")}</span>
              </div>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5" />
                <span className="text-foreground">{t("settings.medicineReminders")}</span>
              </div>
              <Switch checked={medicineReminders} onCheckedChange={setMedicineReminders} />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5" />
                <span className="text-foreground">{t("settings.activityReminders")}</span>
              </div>
              <Switch checked={activityReminders} onCheckedChange={setActivityReminders} />
            </div>
          </Card>
        </div>

        {/* Other settings */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">{t("settings.additional")}</h3>
          <Card className="divide-y divide-border">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="w-full p-4 flex items-center justify-between text-left">
                  <div className="flex items-center gap-3">
                    <Globe className="w-5 h-5 text-muted-foreground" />
                    <span className="text-foreground">{t("settings.language")}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span className="text-sm">{currentLanguage.nativeName}</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                {languages.map((lang) => (
                  <DropdownMenuItem key={lang.code} onClick={() => changeLanguage(lang.code)} className="cursor-pointer flex items-center justify-between">
                    <span>{lang.nativeName}</span>
                    {i18n.language === lang.code && <Check className="w-4 h-4 text-primary" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </Card>
        </div>

        {/* Privacy */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1">{t("settings.privacy")}</h3>
          <Card className="divide-y divide-border">
            <button className="w-full p-4 flex items-center justify-between text-left">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{t("settings.security")}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
            <button className="w-full p-4 flex items-center justify-between text-left">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-muted-foreground" />
                <span className="text-foreground">{t("settings.appPermissions")}</span>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </button>
          </Card>
        </div>

        {/* App version */}
        <div className="text-center pt-4">
          <p className="text-sm text-muted-foreground">{t("common.version")}: 1.0.0</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Settings;
