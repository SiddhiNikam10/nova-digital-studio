import { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

export function useDocumentMeta({ title, description, path = '/' }) {
  useEffect(() => {
    if (title) {
      document.title = title;
    }

    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', description);
      }
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const cleanBase = SITE_CONFIG.siteUrl.replace(/\/$/, '');
      const cleanPath = path.startsWith('/') ? path : `/${path}`;
      canonical.setAttribute('href', `${cleanBase}${cleanPath}`);
    }
  }, [title, description, path]);
}
