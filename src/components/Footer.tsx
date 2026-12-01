import { PERSONAL_INFO } from '../data/portfolio';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#02040a] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="font-mono-code text-xs text-slate-400">
          © {CURRENT_YEAR} {PERSONAL_INFO.name}. Built with React, Three.js &amp; WebGL.
        </p>
        <p className="font-mono-code text-xs text-slate-500">
          {PERSONAL_INFO.location}
        </p>
      </div>
    </footer>
  );
}
