import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowRight, LogIn, Star, Award, GraduationCap, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRegion } from '@/hooks/useRegion';
import { getRegionalDoctorPhoto } from '@/lib/doctorPhotos';

const LandingAuthority = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { region } = useRegion();

  const doctorPhoto = getRegionalDoctorPhoto(region, false, 0);

  const credentials = [
    { icon: GraduationCap, key: 'credential1' },
    { icon: Award, key: 'credential2' },
    { icon: Users, key: 'credential3' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-primary/5">
      <header className="px-6 py-4 flex items-center justify-end max-w-md mx-auto">
        <Button variant="ghost" size="icon" onClick={() => navigate('/auth')} className="text-muted-foreground/50 hover:text-muted-foreground rounded-full">
          <LogIn className="h-4 w-4" />
        </Button>
      </header>

      <div className="px-6 pb-8 max-w-md mx-auto space-y-8">
        {/* Doctor hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="relative inline-block mb-4">
            <img
              src={doctorPhoto}
              alt=""
              className="w-32 h-32 rounded-full object-cover border-4 border-primary/20 mx-auto"
            />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap flex items-center gap-1">
              <Star className="w-3 h-3 fill-current" />
              {t('landing.authority.expertBadge')}
            </div>
          </div>
          <h2 className="text-lg font-bold text-foreground">{t('landing.authority.doctorName')}</h2>
          <p className="text-sm text-muted-foreground">{t('landing.authority.doctorTitle')}</p>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card rounded-2xl p-5 border border-border relative"
        >
          <span className="text-4xl text-primary/20 absolute top-2 left-3">«</span>
          <p className="text-foreground italic leading-relaxed pt-4">
            {t('landing.authority.quote')}
          </p>
        </motion.div>

        {/* Credentials */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="space-y-3">
          {credentials.map((cred, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex items-center gap-3 bg-card rounded-xl p-3 border border-border"
            >
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <cred.icon className="w-5 h-5 text-primary" />
              </div>
              <p className="text-sm font-medium text-foreground">{t(`landing.authority.${cred.key}`)}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xl font-bold text-foreground">15+</p>
            <p className="text-[10px] text-muted-foreground">{t('landing.authority.statYears')}</p>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xl font-bold text-foreground">47K+</p>
            <p className="text-[10px] text-muted-foreground">{t('landing.authority.statClients')}</p>
          </div>
          <div className="bg-card rounded-xl p-3 border border-border">
            <p className="text-xl font-bold text-foreground">4.9</p>
            <p className="text-[10px] text-muted-foreground">{t('landing.authority.statRating')}</p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
          <Button size="lg" onClick={() => navigate('/quiz')} className="w-full h-14 text-lg font-semibold shadow-lg shadow-primary/25 group">
            {t('landing.authority.cta')}
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-3">{t('landing.authority.ctaHint')}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingAuthority;
