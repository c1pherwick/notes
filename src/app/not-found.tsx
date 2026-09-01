import Link from "next/link";
import { Home, Search } from "lucide-react";

function LostAstronaut() {
  return (
    <svg width="240" height="200" viewBox="0 0 240 200" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="30" cy="30" r="1.5" fill="var(--md-outline-variant)" opacity="0.6">
        <animate attributeName="opacity" values="0.3;0.8;0.3" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="200" cy="45" r="1" fill="var(--md-outline-variant)" opacity="0.5">
        <animate attributeName="opacity" values="0.2;0.7;0.2" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="55" cy="160" r="1.5" fill="var(--md-outline-variant)" opacity="0.4">
        <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="185" cy="170" r="1" fill="var(--md-outline-variant)" opacity="0.6">
        <animate attributeName="opacity" values="0.3;0.6;0.3" dur="3.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="120" cy="20" r="1.5" fill="var(--md-outline-variant)" opacity="0.5">
        <animate attributeName="opacity" values="0.2;0.8;0.2" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="15" cy="100" r="1" fill="var(--md-outline-variant)" opacity="0.3">
        <animate attributeName="opacity" values="0.3;0.7;0.3" dur="4.5s" repeatCount="indefinite" />
      </circle>
      <circle cx="225" cy="120" r="1.5" fill="var(--md-outline-variant)" opacity="0.4">
        <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3s" repeatCount="indefinite" />
      </circle>
      <circle cx="200" cy="60" r="25" fill="var(--md-primary-container)" />
      <path d="M185 50 Q200 40 215 50" stroke="var(--md-primary)" strokeWidth="3" fill="none" opacity="0.3" />
      <g transform="translate(85, 40)" style={{ animation: "float 4s ease-in-out infinite" }}>
        <rect x="28" y="52" width="14" height="30" rx="4" fill="var(--md-outline-variant)" stroke="var(--md-outline)" strokeWidth="1.5" />
        <rect x="10" y="45" width="50" height="45" rx="10" fill="var(--md-surface-container)" stroke="var(--md-outline-variant)" strokeWidth="2" />
        <circle cx="35" cy="28" r="24" fill="var(--md-surface-container-high)" stroke="var(--md-outline-variant)" strokeWidth="2" />
        <circle cx="35" cy="28" r="18" fill="var(--md-primary)" opacity="0.15" />
        <circle cx="35" cy="28" r="16" fill="var(--md-primary)" opacity="0.25" />
        <ellipse cx="30" cy="22" rx="6" ry="4" fill="white" opacity="0.4" transform="rotate(-20, 30, 22)" />
        <rect x="-5" y="55" width="15" height="8" rx="4" fill="var(--md-surface-container)" stroke="var(--md-outline-variant)" strokeWidth="1.5" />
        <rect x="60" y="50" width="18" height="8" rx="4" fill="var(--md-surface-container)" stroke="var(--md-outline-variant)" strokeWidth="1.5" transform="rotate(-15, 69, 54)" />
        <rect x="15" y="88" width="12" height="22" rx="5" fill="var(--md-surface-container)" stroke="var(--md-outline-variant)" strokeWidth="1.5" />
        <rect x="38" y="88" width="12" height="22" rx="5" fill="var(--md-surface-container)" stroke="var(--md-outline-variant)" strokeWidth="1.5" />
        <rect x="12" y="106" width="18" height="10" rx="5" fill="var(--md-surface-container-high)" stroke="var(--md-outline-variant)" strokeWidth="1.5" />
        <rect x="35" y="106" width="18" height="10" rx="5" fill="var(--md-surface-container-high)" stroke="var(--md-outline-variant)" strokeWidth="1.5" />
      </g>
      <g style={{ animation: "float 3s ease-in-out infinite 0.5s" }}>
        <circle cx="175" cy="130" r="16" fill="var(--md-primary-container)" />
        <text x="175" y="137" textAnchor="middle" fill="var(--md-primary)" fontSize="22" fontWeight="bold" fontFamily="system-ui">?</text>
      </g>
    </svg>
  );
}

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center" style={{ background: "linear-gradient(180deg, var(--md-inverse-surface) 0%, var(--md-surface-dim) 30%, var(--md-surface) 100%)" }}>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[5%] left-[10%] w-1 h-1 rounded-full bg-white opacity-40" style={{ animation: "twinkle 3s ease-in-out infinite" }} />
        <div className="absolute top-[12%] right-[15%] w-1.5 h-1.5 rounded-full bg-white opacity-30" style={{ animation: "twinkle 4s ease-in-out infinite 1s" }} />
        <div className="absolute top-[8%] left-[45%] w-1 h-1 rounded-full bg-white opacity-50" style={{ animation: "twinkle 2.5s ease-in-out infinite 0.5s" }} />
        <div className="absolute top-[18%] right-[30%] w-1 h-1 rounded-full bg-white opacity-35" style={{ animation: "twinkle 3.5s ease-in-out infinite 1.5s" }} />
        <div className="absolute top-[3%] right-[50%] w-1 h-1 rounded-full bg-white opacity-25" style={{ animation: "twinkle 4s ease-in-out infinite 2s" }} />
      </div>

      <div className="relative z-10 max-w-lg md-anim-fade">
        <div className="mx-auto mb-8"><LostAstronaut /></div>

        <p className="mb-2 md-label-large tracking-widest" style={{ color: "var(--md-primary)" }}>ERROR 404</p>
        <h1 className="mb-4 md-display-small" style={{ color: "var(--md-inverse-on-surface)" }}>Lost in space?</h1>
        <p className="mb-10 md-body-large leading-relaxed" style={{ color: "var(--md-on-surface-variant)" }}>
          This page doesn&apos;t exist — it may have been moved, renamed, or never existed. Let&apos;s get you back.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/"
            className="md-btn md-btn-filled md-btn-icon-auto"
            style={{ boxShadow: "var(--md-elevation-1)" }}>
            <Home className="h-4 w-4" />
            Back to Home
          </Link>
          <Link href="/classes"
            className="md-btn md-btn-outlined">
            <Search className="h-4 w-4" />
            Browse Classes
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes twinkle { 0%, 100% { opacity: 0.2; } 50% { opacity: 0.8; } }
      `}</style>
    </div>
  );
}
