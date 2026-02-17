import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface Ticket {
  id: string;
  doctor_name: string;
  question: string;
  created_at: string;
  answer: string | null;
}

interface TicketsListProps {
  tickets: Ticket[];
  onBack: () => void;
}

const TicketsList = ({ tickets, onBack }: TicketsListProps) => {
  const { t } = useTranslation();

  return (
    <div className="space-y-4">
      <Button variant="ghost" onClick={onBack} className="mb-2">
        <ArrowLeft className="w-4 h-4 mr-2" />
        {t('common.back')}
      </Button>

      {tickets.length === 0 ? (
        <Card className="p-6 text-center">
          <MessageCircle className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
          <p className="text-muted-foreground">{t('consultations.noQuestions')}</p>
        </Card>
      ) : (
        tickets.map((q) => (
          <Card key={q.id} className="p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs text-muted-foreground">{new Date(q.created_at).toLocaleDateString()}</p>
                <p className="text-xs text-primary font-medium">{q.doctor_name}</p>
              </div>
            </div>
            <p className="text-sm text-foreground font-medium">{q.question}</p>
            {q.answer ? (
              <div className="bg-primary/5 rounded-lg p-3 border border-primary/10">
                <p className="text-xs text-primary font-medium mb-1">{t('consultations.doctor')}</p>
                <p className="text-sm text-foreground">{q.answer}</p>
              </div>
            ) : (
              <p className="text-xs text-muted-foreground italic">{t('consultations.questionSent')}</p>
            )}
          </Card>
        ))
      )}
    </div>
  );
};

export default TicketsList;
