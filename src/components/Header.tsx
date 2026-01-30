import { useNavigate } from "react-router-dom";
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

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">ЗД</span>
          </div>
          <span className="font-display font-bold text-foreground">Здоровье</span>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="relative"
            onClick={() => navigate("/notifications")}
          >
            <Bell className="h-5 w-5 text-muted-foreground" />
          </Button>

          {/* Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 bg-card border border-border shadow-lg">
              {user ? (
                <>
                  <DropdownMenuItem onClick={() => navigate("/profile")} className="cursor-pointer">
                    <User className="mr-3 h-4 w-4" />
                    <span>Профиль</span>
                  </DropdownMenuItem>
                  
                  {isAdmin && (
                    <DropdownMenuItem onClick={() => navigate("/admin")} className="cursor-pointer text-primary">
                      <ShieldCheck className="mr-3 h-4 w-4" />
                      <span>Админ-панель</span>
                    </DropdownMenuItem>
                  )}
                  
                  <DropdownMenuItem onClick={() => navigate("/settings")} className="cursor-pointer">
                    <Settings className="mr-3 h-4 w-4" />
                    <span>Настройки</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate("/subscription")} className="cursor-pointer">
                    <CreditCard className="mr-3 h-4 w-4" />
                    <span>Подписка</span>
                  </DropdownMenuItem>
                </>
              ) : (
                <DropdownMenuItem onClick={() => navigate("/auth")} className="cursor-pointer text-primary">
                  <LogIn className="mr-3 h-4 w-4" />
                  <span>Войти / Регистрация</span>
                </DropdownMenuItem>
              )}
              
              <DropdownMenuSeparator />
              
              <DropdownMenuItem onClick={() => navigate("/help")} className="cursor-pointer">
                <HelpCircle className="mr-3 h-4 w-4" />
                <span>Помощь и поддержка</span>
              </DropdownMenuItem>
              
              <DropdownMenuSeparator />
              
              <DropdownMenuItem onClick={() => navigate("/terms")} className="cursor-pointer">
                <FileText className="mr-3 h-4 w-4" />
                <span>Пользовательское соглашение</span>
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => navigate("/privacy")} className="cursor-pointer">
                <Shield className="mr-3 h-4 w-4" />
                <span>Политика конфиденциальности</span>
              </DropdownMenuItem>
              
              {user && (
                <>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    onClick={handleSignOut} 
                    className="cursor-pointer text-destructive focus:text-destructive"
                  >
                    <LogOut className="mr-3 h-4 w-4" />
                    <span>Выйти</span>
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
