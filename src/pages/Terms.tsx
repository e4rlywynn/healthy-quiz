import { PageLayout } from "@/components/PageLayout";

const Terms = () => {
  return (
    <PageLayout title="Пользовательское соглашение">
      <div className="prose prose-sm max-w-none">
        <p className="text-muted-foreground text-sm mb-4">
          Последнее обновление: 30 января 2026 г.
        </p>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">1. Общие положения</h2>
          <p className="text-foreground text-sm leading-relaxed mb-2">
            Настоящее Пользовательское соглашение (далее — «Соглашение») регулирует отношения между владельцем приложения «Здоровье» (далее — «Компания», «мы») и пользователем (далее — «Пользователь», «вы»).
          </p>
          <p className="text-foreground text-sm leading-relaxed">
            Используя приложение, вы подтверждаете, что прочитали, поняли и согласны соблюдать условия данного Соглашения.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">2. Описание сервиса</h2>
          <p className="text-foreground text-sm leading-relaxed mb-2">
            Приложение «Здоровье» предоставляет следующие функции:
          </p>
          <ul className="list-disc list-inside text-foreground text-sm space-y-1 ml-2">
            <li>Трекер приёма лекарств и контроль питания</li>
            <li>Онлайн-консультации с врачами-специалистами</li>
            <li>Трекер физической активности</li>
            <li>Опросы о самочувствии</li>
            <li>Персональные рекомендации по упражнениям</li>
            <li>Доступ к сообществу пользователей</li>
          </ul>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">3. Медицинский отказ от ответственности</h2>
          <p className="text-foreground text-sm leading-relaxed mb-2">
            <strong>Важно:</strong> Информация, предоставляемая в приложении, носит исключительно информационный характер и не является медицинской консультацией, диагнозом или лечением.
          </p>
          <p className="text-foreground text-sm leading-relaxed">
            Перед началом любого лечения, изменением режима приёма лекарств или физических упражнений проконсультируйтесь с квалифицированным врачом.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">4. Регистрация и аккаунт</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Для использования некоторых функций приложения требуется регистрация. Вы обязуетесь предоставить достоверную информацию и поддерживать её актуальность. Вы несёте ответственность за сохранность данных вашего аккаунта.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">5. Подписка и оплата</h2>
          <p className="text-foreground text-sm leading-relaxed mb-2">
            Приложение предлагает бесплатные и платные функции. Подписка оформляется через App Store и автоматически продлевается.
          </p>
          <p className="text-foreground text-sm leading-relaxed">
            Отмена подписки возможна не менее чем за 24 часа до окончания текущего периода через настройки App Store.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">6. Интеллектуальная собственность</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Все материалы приложения, включая тексты, изображения, код и дизайн, являются собственностью Компании и защищены законодательством об авторском праве.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">7. Ограничение ответственности</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Компания не несёт ответственности за любой ущерб, возникший в результате использования или невозможности использования приложения.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">8. Изменения соглашения</h2>
          <p className="text-foreground text-sm leading-relaxed">
            Мы оставляем за собой право изменять условия данного Соглашения. Уведомления об изменениях будут опубликованы в приложении.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="font-display font-bold text-lg text-foreground mb-3">9. Контактная информация</h2>
          <p className="text-foreground text-sm leading-relaxed">
            По вопросам, связанным с данным Соглашением, обращайтесь: support@healthapp.example.com
          </p>
        </section>
      </div>
    </PageLayout>
  );
};

export default Terms;
