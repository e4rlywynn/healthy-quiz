import { useState, useEffect, useMemo } from 'react';
import i18n from '@/i18n';

// Doctor images imports
import doctorRuImage from '@/assets/doctors/doctor-ru.png';
import doctorEnImage from '@/assets/doctors/doctor-en.png';
import doctorEsImage from '@/assets/doctors/doctor-es.png';
import doctorBrImage from '@/assets/doctors/doctor-br.png';
import doctorMxImage from '@/assets/doctors/doctor-mx.png';
import doctorPtImage from '@/assets/doctors/doctor-pt.png';
import doctorDeImage from '@/assets/doctors/doctor-de.png';
import doctorFrImage from '@/assets/doctors/doctor-fr.png';
import doctorAsiaImage from '@/assets/doctors/doctor-asia.png';
import shamanJorgeImage from '@/assets/doctors/shaman-jorge.png';

export type RegionCode = 'ru' | 'en' | 'es' | 'br' | 'mx' | 'pt' | 'de' | 'fr' | 'asia';

export interface RegionalDoctor {
  name: string;
  title: string;
  credentials: string;
  quote: string;
  image: string;
  region: RegionCode;
}

export interface RegionalReviewer {
  name: string;
  avatar: string;
}

// Map browser/system language and country to region code
const languageToRegion: Record<string, RegionCode> = {
  // Russian-speaking
  'ru': 'ru',
  'uk': 'ru', // Ukraine
  'be': 'ru', // Belarus
  'kk': 'ru', // Kazakhstan
  'uz': 'ru', // Uzbekistan
  'ky': 'ru', // Kyrgyzstan
  'tg': 'ru', // Tajikistan
  'az': 'ru', // Azerbaijan
  
  // Spanish-speaking (Spain)
  'es': 'es',
  'ca': 'es', // Catalan
  'gl': 'es', // Galician
  'eu': 'es', // Basque
  
  // Portuguese (Brazil)
  'pt-br': 'br',
  
  // Portuguese (Portugal)
  'pt': 'pt',
  'pt-pt': 'pt',
  
  // German
  'de': 'de',
  'de-at': 'de', // Austria
  'de-ch': 'de', // Switzerland
  
  // French
  'fr': 'fr',
  'fr-ca': 'fr',
  'fr-be': 'fr',
  'fr-ch': 'fr',
  
  // Asian languages
  'ja': 'asia', // Japanese
  'ko': 'asia', // Korean
  'zh': 'asia', // Chinese
  'zh-cn': 'asia',
  'zh-tw': 'asia',
  'vi': 'asia', // Vietnamese
  'th': 'asia', // Thai
  'id': 'asia', // Indonesian
  'ms': 'asia', // Malay
  
  // English (default)
  'en': 'en',
  'en-us': 'en',
  'en-gb': 'en',
  'en-au': 'en',
  'en-ca': 'en',
};

// Country codes to region mapping
const countryToRegion: Record<string, RegionCode> = {
  // Russia and CIS
  'RU': 'ru', 'UA': 'ru', 'BY': 'ru', 'KZ': 'ru', 'UZ': 'ru', 
  'KG': 'ru', 'TJ': 'ru', 'AZ': 'ru', 'AM': 'ru', 'MD': 'ru',
  
  // Spain
  'ES': 'es', 'AD': 'es',
  
  // Mexico
  'MX': 'mx',
  
  // Latin America (Spanish-speaking, except Brazil)
  'AR': 'es', 'CO': 'es', 'CL': 'es', 'PE': 'es', 'VE': 'es',
  'EC': 'es', 'BO': 'es', 'PY': 'es', 'UY': 'es', 'CR': 'es',
  'PA': 'es', 'HN': 'es', 'NI': 'es', 'SV': 'es', 'GT': 'es',
  'CU': 'es', 'DO': 'es', 'PR': 'es',
  
  // Brazil
  'BR': 'br',
  
  // Portugal
  'PT': 'pt', 'AO': 'pt', 'MZ': 'pt',
  
  // Germany
  'DE': 'de', 'AT': 'de', 'CH': 'de', 'LI': 'de',
  
  // France
  'FR': 'fr', 'BE': 'fr', 'LU': 'fr', 'MC': 'fr',
  
  // Asia
  'JP': 'asia', 'KR': 'asia', 'CN': 'asia', 'TW': 'asia', 'HK': 'asia',
  'VN': 'asia', 'TH': 'asia', 'SG': 'asia', 'MY': 'asia', 'ID': 'asia',
  'PH': 'asia',
  
  // English-speaking
  'US': 'en', 'GB': 'en', 'CA': 'en', 'AU': 'en', 'NZ': 'en',
  'IE': 'en', 'ZA': 'en', 'IN': 'en',
};

// Famous doctors per region
const regionDoctors: Record<RegionCode, Omit<RegionalDoctor, 'region'>> = {
  ru: {
    name: 'Хорхе Гонсалес "Эль Брухо"',
    title: 'Традиционный целитель и шаман',
    credentials: 'Специалист по народной медицине и восстановлению суставов',
    quote: 'Congelum объединяет древнюю мудрость с современной наукой. Охлаждающая формула с ментолом обеспечивает мгновенное облегчение и глубокое восстановление.',
    image: shamanJorgeImage,
  },
  en: {
    name: 'Dr. Mehmet Oz',
    title: 'Cardiothoracic Surgeon, TV Personality',
    credentials: 'Columbia University, 10+ Emmy Awards',
    quote: 'Congelum represents a breakthrough in joint health. The cooling formula with menthol provides instant relief and deep recovery within weeks.',
    image: doctorEnImage,
  },
  es: {
    name: 'Jorge González "El Brujo"',
    title: 'Médico y chamán tradicional',
    credentials: 'Especialista en medicina natural y recuperación articular',
    quote: 'Congelum combina la sabiduría ancestral con la ciencia moderna. La fórmula refrescante con mentol proporciona alivio instantáneo y recuperación profunda.',
    image: shamanJorgeImage,
  },
  br: {
    name: 'Dr. Drauzio Varella',
    title: 'Médico Oncologista e Escritor',
    credentials: 'Autor bestseller, Apresentador de TV',
    quote: 'Congelum representa um avanço significativo na saúde articular. A fórmula refrescante com mentol proporciona alívio imediato.',
    image: doctorBrImage,
  },
  mx: {
    name: 'Jorge González "El Brujo"',
    title: 'Médico y chamán tradicional',
    credentials: 'Especialista en medicina natural y recuperación articular',
    quote: 'Congelum combina la sabiduría ancestral con la ciencia moderna. La fórmula refrescante con mentol proporciona alivio instantáneo y recuperación profunda.',
    image: shamanJorgeImage,
  },
  pt: {
    name: 'Dra. Maria Santos',
    title: 'Especialista em Reumatologia',
    credentials: 'Hospital de Santa Maria, Lisboa',
    quote: 'Congelum representa um avanço notável no tratamento articular. A fórmula refrescante com mentol proporciona alívio imediato.',
    image: doctorPtImage,
  },
  de: {
    name: 'Dr. Eckart von Hirschhausen',
    title: 'Arzt und Wissenschaftsjournalist',
    credentials: 'Bestseller-Autor, TV-Moderator',
    quote: 'Congelum ist ein Durchbruch in der Gelenkgesundheit. Die kühlende Formel mit Menthol bietet sofortige Linderung.',
    image: doctorDeImage,
  },
  fr: {
    name: 'Dr. Michel Cymes',
    title: 'Médecin ORL et Présentateur TV',
    credentials: 'Hôpital Européen Georges-Pompidou',
    quote: 'Congelum représente une avancée majeure dans la santé articulaire. La formule rafraîchissante au menthol offre un soulagement immédiat.',
    image: doctorFrImage,
  },
  asia: {
    name: 'Dr. Hiroshi Tanaka',
    title: 'Orthopedic Specialist',
    credentials: 'Tokyo University Hospital',
    quote: 'Congelumは関節の健康における画期的な進歩です。メントール配合の冷却フォーミュラが即座に痛みを和らげます。',
    image: doctorAsiaImage,
  },
};

// Regional reviewer names
const regionReviewers: Record<RegionCode, RegionalReviewer[]> = {
  ru: [
    { name: 'Сергей Н.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Людмила В.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'Павел К.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Марина Д.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    { name: 'Олег Т.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Ирина С.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
    { name: 'Андрей М.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Татьяна Л.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
  ],
  en: [
    { name: 'John S.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Sarah M.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'Michael R.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Jennifer L.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    { name: 'David W.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Emily K.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
  ],
  es: [
    { name: 'Carlos G.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'María L.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'Antonio R.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Carmen S.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    { name: 'Javier M.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Isabel F.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
  ],
  br: [
    { name: 'João P.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Ana C.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'Pedro S.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Juliana R.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    { name: 'Lucas M.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Fernanda L.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
  ],
  mx: [
    { name: 'Miguel Á.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Guadalupe H.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'José L.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Rosa M.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    { name: 'Francisco J.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Patricia G.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
  ],
  pt: [
    { name: 'Manuel S.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Teresa L.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'António R.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Catarina M.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    { name: 'Ricardo F.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Inês C.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
  ],
  de: [
    { name: 'Thomas M.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Sabine K.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'Klaus W.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Andrea S.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    { name: 'Hans B.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Monika L.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
  ],
  fr: [
    { name: 'Pierre D.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Marie C.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'Jean-Luc M.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Sophie L.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    { name: 'François B.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Isabelle R.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
  ],
  asia: [
    { name: 'Kenji T.', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
    { name: 'Yuki S.', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    { name: 'Hiroshi M.', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Sakura K.', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    { name: 'Wei L.', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    { name: 'Min-Ji P.', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
  ],
};

// Regional doctor consultation names (for database doctors display)
const regionDoctorNames: Record<RegionCode, { male: string[]; female: string[] }> = {
  ru: {
    male: ['Алексей Петров', 'Дмитрий Сидоров', 'Михаил Козлов', 'Андрей Новиков', 'Сергей Морозов'],
    female: ['Елена Иванова', 'Ольга Смирнова', 'Наталья Волкова', 'Анна Соколова', 'Мария Лебедева'],
  },
  en: {
    male: ['Dr. James Wilson', 'Dr. Robert Smith', 'Dr. Michael Brown', 'Dr. David Johnson', 'Dr. William Davis'],
    female: ['Dr. Sarah Miller', 'Dr. Emily Anderson', 'Dr. Jessica Taylor', 'Dr. Amanda White', 'Dr. Rachel Green'],
  },
  es: {
    male: ['Dr. Carlos García', 'Dr. Antonio López', 'Dr. José Martínez', 'Dr. Manuel Rodríguez', 'Dr. Francisco Hernández'],
    female: ['Dra. María Sánchez', 'Dra. Carmen Fernández', 'Dra. Isabel González', 'Dra. Ana Díaz', 'Dra. Laura Pérez'],
  },
  br: {
    male: ['Dr. Carlos Silva', 'Dr. Pedro Santos', 'Dr. Lucas Oliveira', 'Dr. João Souza', 'Dr. Marcos Costa'],
    female: ['Dra. Ana Paula', 'Dra. Juliana Lima', 'Dra. Fernanda Alves', 'Dra. Camila Rocha', 'Dra. Beatriz Carvalho'],
  },
  mx: {
    male: ['Dr. Juan Hernández', 'Dr. Miguel López', 'Dr. Carlos Ramírez', 'Dr. José García', 'Dr. Luis Martínez'],
    female: ['Dra. María Flores', 'Dra. Guadalupe Torres', 'Dra. Rosa Morales', 'Dra. Patricia Jiménez', 'Dra. Sandra Ruiz'],
  },
  pt: {
    male: ['Dr. Manuel Santos', 'Dr. António Silva', 'Dr. José Costa', 'Dr. Ricardo Ferreira', 'Dr. Pedro Oliveira'],
    female: ['Dra. Maria Sousa', 'Dra. Teresa Rodrigues', 'Dra. Catarina Pereira', 'Dra. Inês Martins', 'Dra. Sofia Lopes'],
  },
  de: {
    male: ['Dr. Thomas Müller', 'Dr. Klaus Schmidt', 'Dr. Hans Weber', 'Dr. Michael Fischer', 'Dr. Stefan Wagner'],
    female: ['Dr. Sabine Becker', 'Dr. Andrea Schneider', 'Dr. Monika Hoffmann', 'Dr. Claudia Schäfer', 'Dr. Petra Koch'],
  },
  fr: {
    male: ['Dr. Pierre Dupont', 'Dr. Jean-Luc Martin', 'Dr. François Bernard', 'Dr. Michel Dubois', 'Dr. Philippe Moreau'],
    female: ['Dr. Marie Laurent', 'Dr. Sophie Thomas', 'Dr. Isabelle Robert', 'Dr. Claire Richard', 'Dr. Nathalie Petit'],
  },
  asia: {
    male: ['Dr. Kenji Tanaka', 'Dr. Hiroshi Yamamoto', 'Dr. Wei Chen', 'Dr. Jin-Ho Kim', 'Dr. Takeshi Suzuki'],
    female: ['Dr. Yuki Sato', 'Dr. Sakura Watanabe', 'Dr. Mei Lin', 'Dr. Min-Ji Park', 'Dr. Haruka Ito'],
  },
};

async function detectCountryFromIP(): Promise<string | null> {
  try {
    const response = await fetch('https://ipapi.co/json/', { 
      signal: AbortSignal.timeout(3000) 
    });
    if (!response.ok) return null;
    const data = await response.json();
    return data.country_code || null;
  } catch {
    return null;
  }
}

function getRegionFromLanguage(): RegionCode {
  const browserLang = navigator.language?.toLowerCase() || 'en';
  
  // Check full locale first (e.g., pt-br)
  if (languageToRegion[browserLang]) {
    return languageToRegion[browserLang];
  }
  
  // Check language code only (e.g., pt)
  const langCode = browserLang.split('-')[0];
  if (languageToRegion[langCode]) {
    return languageToRegion[langCode];
  }
  
  return 'en';
}

export function useRegion() {
  const [region, setRegion] = useState<RegionCode>(() => {
    // Check localStorage first
    const stored = localStorage.getItem('detected_region');
    if (stored && regionDoctors[stored as RegionCode]) {
      return stored as RegionCode;
    }
    return getRegionFromLanguage();
  });
  
  const [isDetecting, setIsDetecting] = useState(false);

  useEffect(() => {
    // If already detected, don't re-detect
    if (localStorage.getItem('detected_region')) return;
    
    setIsDetecting(true);
    
    detectCountryFromIP().then(countryCode => {
      if (countryCode && countryToRegion[countryCode]) {
        const detectedRegion = countryToRegion[countryCode];
        setRegion(detectedRegion);
        localStorage.setItem('detected_region', detectedRegion);
      } else {
        // Fallback to language-based detection
        const langRegion = getRegionFromLanguage();
        setRegion(langRegion);
        localStorage.setItem('detected_region', langRegion);
      }
      setIsDetecting(false);
    });
  }, []);

  const doctor = useMemo<RegionalDoctor>(() => ({
    ...regionDoctors[region],
    region,
  }), [region]);

  const reviewers = useMemo(() => regionReviewers[region], [region]);
  
  const doctorNames = useMemo(() => regionDoctorNames[region], [region]);

  const getRandomReviewer = useMemo(() => {
    return () => {
      const list = regionReviewers[region];
      return list[Math.floor(Math.random() * list.length)];
    };
  }, [region]);

  const getRandomDoctorName = useMemo(() => {
    return (isFemale: boolean) => {
      const names = isFemale ? doctorNames.female : doctorNames.male;
      return names[Math.floor(Math.random() * names.length)];
    };
  }, [doctorNames]);

  return {
    region,
    setRegion,
    isDetecting,
    doctor,
    reviewers,
    doctorNames,
    getRandomReviewer,
    getRandomDoctorName,
  };
}

export { regionDoctors, regionReviewers, regionDoctorNames };
