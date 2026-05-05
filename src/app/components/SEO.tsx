import { useEffect } from 'react';

export function SEO() {
  useEffect(() => {
    document.title = 'Best Chemistry Coaching for JEE & NEET | Anmol Das';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Join small batch chemistry coaching with proven JEE & NEET results. Personalized mentoring by Anmol Das. AIR 55 achiever, top 1000 rankers. Limited seats - 15 students per batch.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Join small batch chemistry coaching with proven JEE & NEET results. Personalized mentoring by Anmol Das. AIR 55 achiever, top 1000 rankers. Limited seats - 15 students per batch.';
      document.head.appendChild(meta);
    }

    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute('content', 'Chemistry coaching for JEE, Best chemistry teacher, NEET chemistry coaching, Small batch JEE coaching, Chemistry tutor India, JEE Advanced chemistry, Personal chemistry tutor, Anmol Das');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'keywords';
      meta.content = 'Chemistry coaching for JEE, Best chemistry teacher, NEET chemistry coaching, Small batch JEE coaching, Chemistry tutor India, JEE Advanced chemistry, Personal chemistry tutor, Anmol Das';
      document.head.appendChild(meta);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', 'Best Chemistry Coaching for JEE & NEET | Anmol Das');
    } else {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:title');
      meta.content = 'Best Chemistry Coaching for JEE & NEET | Anmol Das';
      document.head.appendChild(meta);
    }

    const ogDescription = document.querySelector('meta[property="og:description"]');
    if (ogDescription) {
      ogDescription.setAttribute('content', 'Join small batch chemistry coaching with proven JEE & NEET results. Personalized mentoring, top ranks, limited seats.');
    } else {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:description');
      meta.content = 'Join small batch chemistry coaching with proven JEE & NEET results. Personalized mentoring, top ranks, limited seats.';
      document.head.appendChild(meta);
    }

    const ogType = document.querySelector('meta[property="og:type"]');
    if (ogType) {
      ogType.setAttribute('content', 'website');
    } else {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:type');
      meta.content = 'website';
      document.head.appendChild(meta);
    }
  }, []);

  return null;
}
