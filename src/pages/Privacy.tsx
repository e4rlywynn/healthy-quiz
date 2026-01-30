import { PageLayout } from "@/components/PageLayout";

const Privacy = () => {
  return (
    <PageLayout title="Политика конфиденциальности">
      <div className="prose prose-sm max-w-none">
        <p className="text-muted-foreground text-sm mb-4">
          Последнее обновление: 30 января 2026 г.
        </p>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">1. Введение</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Мы ценим вашу конфиденциальность и стремимся защитить ваши персональные данные. Настоящая Политика конфиденциальности описывает, какие данные мы собираем, как их используем и защищаем.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">2. Какие данные мы собираем</h2>
          <p className="text-foreground text-sm leading-relaxed mb-2">Мы можем собирать следующие категории данных:</p>
          <ul className="list-disc list-inside text-foreground text-sm space-y-1 ml-2">
            <li><strong>Личные данные:</strong> имя, email, дата рождения</li>
            <li><strong>Данные о здоровье:</strong> информация о лекарствах, показатели активности, данные о самочувствии</li>
            <li><strong>Технические данные:</strong> тип устройства, версия ОС, идентификаторы устройства</li>
            <li><strong>Данные об использовании:</strong> действия в приложении, предпочтения</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">3. Как мы используем данные</h2>
          <p className="text-foreground text-sm leading-relaxed mb-2">Ваши данные используются для:</p>
          <ul className="list-disc list-inside text-foreground text-sm space-y-1 ml-2">
            <li>Предоставления и улучшения сервиса</li>
            <li>Персонализации рекомендаций</li>
            <li>Отправки уведомлений и напоминаний</li>
            <li>Связи с вами по вопросам поддержки</li>
            <li>Аналитики и улучшения приложения</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">4. Защита данных о здоровье</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Мы понимаем особую чувствительность данных о здоровье. Все медицинские данные шифруются при передаче и хранении. Мы не продаём и не передаём ваши данные о здоровье третьим лицам без вашего явного согласия.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">5. Передача данных третьим лицам</h2>
          <p className="text-foreground text-sm leading-relaxed mb-2">
            Мы можем передавать данные только:
          </p>
          <ul className="list-disc list-inside text-foreground text-sm space-y-1 ml-2">
            <li>Поставщикам услуг, которые помогают нам предоставлять сервис</li>
            <li>По требованию законодательства</li>
            <li>С вашего согласия</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">6. Ваши права</h2>
          <p className="text-foreground text-sm leading-relaxed mb-2">Вы имеете право:</p>
          <ul className="list-disc list-inside text-foreground text-sm space-y-1 ml-2">
            <li>Получить доступ к своим данным</li>
            <li>Исправить неточные данные</li>
            <li>Удалить свои данные</li>
            <li>Экспортировать свои данные</li>
            <li>Отозвать согласие на обработку</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">7. Хранение данных</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Мы храним ваши данные до тех пор, пока это необходимо для предоставления сервиса или пока вы не запросите их удаление. После удаления аккаунта данные удаляются в течение 30 дней.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">8. Безопасность</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Мы применяем современные меры безопасности для защиты ваших данных, включая шифрование, безопасные серверы и регулярные проверки безопасности.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">9. Дети</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Приложение не предназначено для детей младше 16 лет. Мы не собираем сознательно данные детей.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">10. Контакты</h2>
          <p className="text-foreground text-sm leading-relaxed">
            По вопросам конфиденциальности обращайтесь: privacy@healthapp.example.com
          </p>
        </section>
      </div>
    </PageLayout>
  );
};

export default Privacy;
