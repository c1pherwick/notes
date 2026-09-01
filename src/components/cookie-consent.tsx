"use client";

import { useState, useEffect } from "react";
import { Cookie, X } from "lucide-react";
import { Switch } from "@/components/ui/switch";

const CONSENT_KEY = "neb-cookie-consent";

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [analytics, setAnalytics] = useState(true);
  const [ads, setAds] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const acceptAll = () => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({
      analytics: true,
      ads: true,
      timestamp: Date.now(),
    }));
    setVisible(false);
    loadGoogleAnalytics();
  };

  const acceptNecessary = () => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({
      analytics: false,
      ads: false,
      timestamp: Date.now(),
    }));
    setVisible(false);
  };

  const savePreferences = () => {
    localStorage.setItem(CONSENT_KEY, JSON.stringify({
      analytics,
      ads,
      timestamp: Date.now(),
    }));
    setVisible(false);
    if (analytics) loadGoogleAnalytics();
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[100] p-4 sm:p-6">
      <div className="mx-auto max-w-3xl md-card md-card-elevated md-anim-slide p-5 sm:p-6" style={{ boxShadow: "var(--md-elevation-3)" }}>
        <div className="flex items-start gap-4">
          <span className="md-stat-card-icon shrink-0" style={{ background: "var(--md-primary-container)", color: "var(--md-primary)" }}>
            <Cookie className="h-5 w-5" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <h3 className="md-title-medium" style={{ color: "var(--md-on-surface)" }}>Cookie Preferences</h3>
              <button
                type="button"
                onClick={acceptNecessary}
                className="md-btn-icon shrink-0"
                style={{ width: 32, height: 32 }}
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-1 md-body-medium leading-relaxed" style={{ color: "var(--md-on-surface-variant)" }}>
              We use cookies to improve your experience, serve personalized ads through
              Google AdSense, and analyze site traffic with Google Analytics. You can
              choose which cookies to allow.
            </p>

            {showDetails && (
              <div className="mt-4 space-y-3 md-card md-card-outlined p-4">
                <div className="flex items-center gap-3">
                  <Switch checked disabled onChange={() => {}} label="Necessary" />
                  <p className="md-body-small" style={{ color: "var(--md-on-surface-variant)" }}>Required for the site to function</p>
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={analytics} onChange={setAnalytics} label="Analytics" />
                  <p className="md-body-small" style={{ color: "var(--md-on-surface-variant)" }}>Google Analytics to understand usage</p>
                </div>
                <div className="flex items-center gap-3">
                  <Switch checked={ads} onChange={setAds} label="Advertising" />
                  <p className="md-body-small" style={{ color: "var(--md-on-surface-variant)" }}>Google AdSense personalized ads</p>
                </div>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={acceptAll}
                className="md-btn md-btn-filled"
              >
                Accept All
              </button>
              <button
                type="button"
                onClick={acceptNecessary}
                className="md-btn md-btn-tonal"
              >
                Necessary Only
              </button>
              {showDetails ? (
                <button
                  type="button"
                  onClick={savePreferences}
                  className="md-btn md-btn-outlined"
                >
                  Save Preferences
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowDetails(true)}
                  className="md-btn md-btn-text"
                >
                  Customize
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function loadGoogleAnalytics() {
  // GA is already loaded via the layout script tag
}
