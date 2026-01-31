import { useTranslation } from 'react-i18next';
import { PageLayout } from "@/components/PageLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  MessageCircle, 
  Mail, 
  FileQuestion, 
  ChevronRight,
  ExternalLink
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const Help = () => {
  const { t, i18n } = useTranslation();
  const isRussian = i18n.language === 'ru';
  
  const faqs = isRussian ? [
    {
      question: "Как добавить напоминание о приёме лекарства?",
      answer: "Откройте раздел «Приём лекарств», нажмите кнопку «+» и заполните информацию о лекарстве, дозировке и времени приёма."
    },
    {
      question: "Как отменить подписку?",
      answer: "Подписка управляется через App Store. Перейдите в Настройки iPhone → Apple ID → Подписки и выберите приложение «Здоровье»."
    },
    {
      question: "Как удалить аккаунт?",
      answer: "Перейдите в Профиль → Настройки → Безопасность → Удалить аккаунт. После подтверждения ваши данные будут удалены в течение 30 дней."
    },
    {
      question: "Безопасны ли мои данные о здоровье?",
      answer: "Да, все данные шифруются при передаче и хранении. Мы не передаём ваши медицинские данные третьим лицам без вашего согласия."
    },
    {
      question: "Как связаться с врачом?",
      answer: "Откройте раздел «Консультации» и выберите специалиста. Консультации доступны для пользователей с премиум-подпиской."
    },
  ] : [
    {
      question: "How do I add a medication reminder?",
      answer: "Open the 'Medications' section, tap the '+' button, and fill in the medication details, dosage, and schedule."
    },
    {
      question: "How do I cancel my subscription?",
      answer: "Subscriptions are managed through the App Store. Go to iPhone Settings → Apple ID → Subscriptions and select the 'Health' app."
    },
    {
      question: "How do I delete my account?",
      answer: "Go to Profile → Settings → Security → Delete Account. After confirmation, your data will be deleted within 30 days."
    },
    {
      question: "Is my health data secure?",
      answer: "Yes, all data is encrypted during transmission and storage. We do not share your medical data with third parties without your consent."
    },
    {
      question: "How do I contact a doctor?",
      answer: "Open the 'Consultations' section and choose a specialist. Consultations are available for users with a premium subscription."
    },
  ];

  return (
    <PageLayout title={t('help.title')}>
      <div className="space-y-6">
        {/* Contact options */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4 text-center">
            <div className="w-12 h-12 rounded-full bg-health-doctor-light mx-auto mb-3 flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-health-doctor" />
            </div>
            <h3 className="font-medium text-foreground text-sm mb-1">{t('help.chatSupport')}</h3>
            <p className="text-xs text-muted-foreground mb-3">{t('help.chatResponseTime')}</p>
            <Button size="sm" className="w-full">{t('help.write')}</Button>
          </Card>

          <Card className="p-4 text-center">
            <div className="w-12 h-12 rounded-full bg-health-activity-light mx-auto mb-3 flex items-center justify-center">
              <Mail className="w-6 h-6 text-health-activity" />
            </div>
            <h3 className="font-medium text-foreground text-sm mb-1">{t('help.email')}</h3>
            <p className="text-xs text-muted-foreground mb-3">{t('help.emailResponseTime')}</p>
            <Button size="sm" variant="outline" className="w-full">{t('help.write')}</Button>
          </Card>
        </div>

        {/* FAQ */}
        <div>
          <h3 className="font-display font-semibold text-foreground mb-3 px-1 flex items-center gap-2">
            <FileQuestion className="w-5 h-5" />
            {t('help.faq')}
          </h3>
          <Card className="p-2">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b last:border-b-0">
                  <AccordionTrigger className="text-left text-sm font-medium py-3 px-2 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground px-2 pb-3">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        </div>

        {/* Additional links */}
        <Card className="divide-y divide-border">
          <button className="w-full p-4 flex items-center justify-between text-left">
            <span className="text-foreground text-sm">{t('help.reportProblem')}</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="w-full p-4 flex items-center justify-between text-left">
            <span className="text-foreground text-sm">{t('help.suggestImprovement')}</span>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <a 
            href="https://healthapp.example.com/help" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full p-4 flex items-center justify-between text-left"
          >
            <span className="text-foreground text-sm">{t('help.helpCenter')}</span>
            <ExternalLink className="w-4 h-4 text-muted-foreground" />
          </a>
        </Card>
      </div>
    </PageLayout>
  );
};

export default Help;
