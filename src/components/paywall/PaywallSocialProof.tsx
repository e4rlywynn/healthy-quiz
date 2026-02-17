import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { trackEvent } from '@/lib/analytics';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalPricing } from '@/lib/regionalPricing';
import { ArrowRight, Star, X, Sparkles, CheckCircle2, Users, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { getTestimonialAvatar } from '@/lib/testimonialAvatars';

const PaywallSocialProof = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const { region } = useRegion();
  const pricing = getRegionalPricing(region);

  useEffect(() => { trackEvent('paywall_view', { ab_variant: 'social_proof' }); localStorage.setItem('paywall_visited', 'true'); }, []);

  const reviews = [
    { name: t('paywall.socialProof.name1', 'Анна К., 52'), text: t('paywall.socialProof.text1', 'За месяц боли в коленях ушли на 80%. Персональный план упражнений работает невероятно!'), days: 3 },
    { name: t('paywall.socialProof.name2', 'Дмитрий П., 48'), text: t('paywall.socialProof.text2', 'Видео от эксперта открыло глаза на мою проблему. Через 2 недели начал бегать снова.'), days: 7 },
    { name: t('paywall.socialProof.name3', 'Елена В., 55'), text: t('paywall.socialProof.text3', 'Лучшие деньги, потраченные на здоровье. Наконец-то сплю без боли в спине.'), days: 5 },
  ];

  return (
    <div className="min-h-screen bg-background px-6 py-8 max-w-md mx-auto space-y-5">
      <div className="flex justify-end"><button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'social_proof' }); navigate('/'); }} className="p-2"><X className="w-5 h-5 text-muted-foreground" /></button></div>

      <div className="text-center space-y-2">
        <Sparkles className="w-8 h-8 text-primary mx-auto" />
        <h1 className="text-2xl font-bold text-foreground">{t('paywall.socialProof.title', '47 000+ довольных пользователей')}</h1>
        <p className="text-sm text-muted-foreground">{t('paywall.socialProof.subtitle', 'Присоединитесь к тем, кто уже изменил свою жизнь')}</p>
      </div>

      {/* Overall rating */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="flex items-center justify-center gap-1">
        {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />)}
        <span className="ml-2 text-sm font-medium text-foreground">4.9/5</span>
      </motion.div>

      <div className="space-y-3">
        {reviews.map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-3 mb-2">
              <img src={getTestimonialAvatar(i18n.language, i)} alt="" className="w-10 h-10 rounded-full object-cover" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">{r.name}</p>
                <div className="flex items-center gap-1">
                  <div className="flex gap-0.5">{[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-amber-400 text-amber-400" />)}</div>
                  <span className="text-[10px] text-muted-foreground ml-1">{r.days}d ago</span>
                </div>
              </div>
              <span className="text-[10px] text-primary/70 bg-primary/10 px-2 py-0.5 rounded-full flex items-center gap-0.5"><CheckCircle2 className="w-2.5 h-2.5" /> Verified</span>
            </div>
            <p className="text-sm text-foreground">"{r.text}"</p>
          </motion.div>
        ))}
      </div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55 }} className="grid grid-cols-3 gap-2">
        {[
          { value: '94%', label: t('paywall.socialProof.stat1', 'видят результат') },
          { value: '-91%', label: t('paywall.socialProof.stat2', 'снижение боли') },
          { value: '30', label: t('paywall.socialProof.stat3', 'дней до результата') },
        ].map((s, i) => (
          <div key={i} className="bg-primary/5 rounded-xl border border-primary/20 p-2.5 text-center">
            <p className="text-lg font-bold text-primary">{s.value}</p>
            <p className="text-[10px] text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </motion.div>

      {/* What's included */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="space-y-2">
        {[
          t('paywall.socialProof.feat1', 'Персональный план восстановления'),
          t('paywall.socialProof.feat2', 'Онлайн-консультации со специалистами'),
          t('paywall.socialProof.feat3', 'Контроль прогресса и лекарств'),
        ].map((text, i) => (
          <div key={i} className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
            <span className="text-sm text-foreground">{text}</span>
          </div>
        ))}
      </motion.div>

      <div className="text-center">
        <p className="text-sm text-muted-foreground">{t('paywall.socialProof.from', 'от')}</p>
        <p className="text-3xl font-bold text-foreground">{pricing.yearly.perDay}</p>
        <p className="text-xs text-muted-foreground">{t('paywall.socialProof.perDay', 'в день')}</p>
      </div>

      <Button onClick={() => { trackEvent('paywall_subscribe', { ab_variant: 'social_proof' }); navigate('/subscription'); }} className="w-full h-14 text-lg font-bold rounded-2xl group">
        {t('paywall.socialProof.cta', 'Присоединиться')} <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
      </Button>
      <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><Shield className="w-3 h-3" /> {t('paywall.guarantee30', '30 дней гарантия')}</span>
        <span>•</span>
        <span>{t('paywall.cancelAnytime', 'Отмена в 1 клик')}</span>
      </div>
      <button onClick={() => { trackEvent('paywall_dismiss', { ab_variant: 'social_proof' }); navigate('/'); }} className="w-full text-sm text-muted-foreground text-center">{t('paywall.later', 'Может позже')}</button>
    </div>
  );
};

export default PaywallSocialProof;