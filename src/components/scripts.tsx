"use client";

import { useEffect } from "react";

const AD_CLIENT = "ca-pub-3110330186074798";
const GA_ID = "G-N1P3EHD0D6";

export function ExternalScripts() {
  useEffect(() => {
    // Google Analytics
    const dl = document.createElement("script");
    dl.async = true;
    dl.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(dl);

    // GA config
    const ga = document.createElement("script");
    ga.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${GA_ID}', {
        page_title: document.title,
        page_location: window.location.href,
      });
    `;
    document.head.appendChild(ga);

    // AdSense
    const ad = document.createElement("script");
    ad.async = true;
    ad.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`;
    ad.crossOrigin = "anonymous";
    document.head.appendChild(ad);
  }, []);

  return null;
}
