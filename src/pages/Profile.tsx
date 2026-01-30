import { PageLayout } from "@/components/PageLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { User, Mail, Phone, Calendar, Edit2 } from "lucide-react";

const Profile = () => {
  return (
    <PageLayout title="Профиль">
      <div className="space-y-6">
        {/* Avatar section */}
        <div className="flex flex-col items-center py-6">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <User className="w-12 h-12 text-primary" />
          </div>
          <h2 className="font-display font-bold text-xl text-foreground">Пользователь</h2>
          <p className="text-muted-foreground text-sm">Добавьте информацию о себе</p>
          <Button variant="outline" size="sm" className="mt-4">
            <Edit2 className="w-4 h-4 mr-2" />
            Редактировать профиль
          </Button>
        </div>

        {/* Info cards */}
        <Card className="p-4 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-health-doctor-light flex items-center justify-center">
              <Mail className="w-5 h-5 text-health-doctor" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email</p>
              <p className="font-medium text-foreground">Не указан</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-health-activity-light flex items-center justify-center">
              <Phone className="w-5 h-5 text-health-activity" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Телефон</p>
              <p className="font-medium text-foreground">Не указан</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-health-mood-light flex items-center justify-center">
              <Calendar className="w-5 h-5 text-health-mood" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Дата рождения</p>
              <p className="font-medium text-foreground">Не указана</p>
            </div>
          </div>
        </Card>

        {/* Medical info placeholder */}
        <Card className="p-4">
          <h3 className="font-display font-semibold text-foreground mb-2">Медицинская информация</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Добавьте информацию о здоровье для более точных рекомендаций
          </p>
          <Button variant="outline" className="w-full">Добавить информацию</Button>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Profile;
