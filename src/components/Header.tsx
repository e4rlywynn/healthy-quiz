import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { 
  Menu, 
  Settings, 
  User, 
  CreditCard, 
  FileText, 
  Shield, 
  HelpCircle,
  Bell,
  LogOut,
  LogIn,
  ShieldCheck
} from "lucide-react";
import { AppLogo } from "@/components/AppLogo";
import { ActivityTimer } from "@/components/ActivityTimer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

export function Header() {
  const navigate = useNavigate();
  const { user, isAdmin, signOut } = useAuth();
  const { t } = useTranslation();

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 glass-strong">
      <div className="max-w-lg mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer group" 
          onClick={() => navigate("/")}
        >
          <div className="transition-transform duration-300 group-hover:scale-105">
            <AppLogo size="md" />
          </div>
          <span className="font-display font-bold text-lg text-foreground group-hover:text-gradient transition-all hidden sm:inline">
            {t("common.appName")}
          </span>
        </div>

        {/* Activity Timer - only for logged in users */}
        {user && <ActivityTimer />}

        {/* Right side actions */}
        <div className="flex items-center gap-1">
          {/* Notifications */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative rounded-xl hover:bg-primary/10 transition-colors"
            onClick={() => navigate("/notifications")}
          >
            <Bell className="h-5 w-5 text-muted-foreground" />
            {/* Notification dot */}
            <span className="absolute top-2 right-2 w-2 h-2 bg-health-medicine rounded-full" />
          </Button>

          {/* Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon"
                className="rounded-xl hover:bg-primary/10 transition-colors"
              >
                <Menu className="h-5 w-5 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent 
              align="end" 
              className="w-60 glass-strong rounded-xl shadow-xl border-border/50 p-2"
            >
              {user ? (
                <>
                  <DropdownMenuItem 
                    onClick={() => navigate("/profile")} 
                    className="cursor-pointer rounded-lg py-3 px-3 focus:bg-primary/10"
                  >
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <span className="font-medium">{t("nav.profile")}</span>
                  </DropdownMenuItem>
                  
                  {isAdmin && (
                    <DropdownMenuItem 
                      onClick={() => navigate("/admin")} 
                      className="cursor-pointer rounded-lg py-3 px-3 text-primary focus:bg-primary/10"
                    >
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                        <ShieldCheck className="h-4 w-4" />
                      </div>
                      <span className="font-medium">{t("nav.admin")}</span>
                    </DropdownMenuItem>
                  )}
                  
                  <DropdownMenuItem 
                    onClick={() => navigate("/settings")} 
                    className="cursor-pointer rounded-lg py-3 px-3 focus:bg-primary/10"
                  >
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center mr-3">
                      <Settings className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="font-medium">{t("nav.settings")}</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={() => navigate("/subscription")} 
                    className="cursor-pointer rounded-lg py-3 px-3 focus:bg-primary/10"
                  >
                    <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center mr-3">
                      <CreditCard className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="font-medium">{t("nav.subscription")}</span>
                  </DropdownMenuItem>
                </>
              ) : (
                <DropdownMenuItem 
                  onClick={() => navigate("/onboarding")} 
                  className="cursor-pointer rounded-lg py-3 px-3 text-primary focus:bg-primary/10"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                    <LogIn className="h-4 w-4" />
                  </div>
                  <span className="font-medium">{t("nav.signIn")}</span>
                </DropdownMenuItem>
              )}
              
              <DropdownMenuSeparator className="my-2 bg-border/50" />
              
              <DropdownMenuItem 
                onClick={() => navigate("/help")} 
                className="cursor-pointer rounded-lg py-2.5 px-3 focus:bg-primary/10"
              >
                <HelpCircle className="mr-3 h-4 w-4 text-muted-foreground" />
                <span>{t("nav.help")}</span>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator className="my-2 bg-border/50" />
              
              <DropdownMenuItem 
                onClick={() => navigate("/terms")} 
                className="cursor-pointer rounded-lg py-2.5 px-3 focus:bg-primary/10"
              >
                <FileText className="mr-3 h-4 w-4 text-muted-foreground" />
                <span>{t("nav.terms")}</span>
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => navigate("/privacy")} 
                className="cursor-pointer rounded-lg py-2.5 px-3 focus:bg-primary/10"
              >
                <Shield className="mr-3 h-4 w-4 text-muted-foreground" />
                <span>{t("nav.privacy")}</span>
              </DropdownMenuItem>
              
              {user && (
                <>
                  <DropdownMenuSeparator className="my-2 bg-border/50" />
                  <DropdownMenuItem 
                    onClick={handleSignOut} 
                    className="cursor-pointer rounded-lg py-2.5 px-3 text-destructive focus:text-destructive focus:bg-destructive/10"
                  >
                    <LogOut className="mr-3 h-4 w-4" />
                    <span className="font-medium">{t("nav.signOut")}</span>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
