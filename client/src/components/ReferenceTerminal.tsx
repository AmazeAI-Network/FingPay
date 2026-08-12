/* Reference terminal interaction: dark hardware-inspired payment card with a deliberately illustrative fingerprint scan state. */
import { useEffect, useRef, useState } from 'react';
import { Check, Fingerprint, RotateCcw, Volume2, VolumeX } from 'lucide-react';

type TerminalState = 'ready' | 'scanning' | 'approved';
type ScanStage = 'ready' | 'detecting' | 'reading' | 'matching';

const stageLabels: Record<ScanStage, string> = {
  ready: 'Tap the sensor to pay — try it',
  detecting: 'Detecting finger placement…',
  reading: 'Reading biometric signal…',
  matching: 'Matching identity to payment rail…',
};

export default function ReferenceTerminal() {
  const [state, setState] = useState<TerminalState>('ready');
  const [stage, setStage] = useState<ScanStage>('ready');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const soundEnabledRef = useRef(soundEnabled);
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  const playTone = (kind: 'start' | 'pulse' | 'success' | 'reset') => {
    if (!soundEnabledRef.current || typeof window === 'undefined') return;
    try {
      const AudioContextConstructor = window.AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioContextConstructor) return;
      const context = audioContextRef.current ?? new AudioContextConstructor();
      audioContextRef.current = context;
      void context.resume();
      const now = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      const frequency = kind === 'success' ? 660 : kind === 'start' ? 440 : kind === 'reset' ? 250 : 520;
      const duration = kind === 'success' ? 0.24 : 0.12;
      oscillator.type = kind === 'success' ? 'sine' : 'triangle';
      oscillator.frequency.setValueAtTime(frequency, now);
      if (kind === 'success') oscillator.frequency.linearRampToValueAtTime(880, now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(now);
      oscillator.stop(now + duration);
    } catch {
      // Sound is enhancement-only; unsupported or blocked audio must not affect the demo.
    }
  };

  useEffect(() => {
    if (state !== 'scanning') return;
    setStage('detecting');
    const timers = [
      window.setTimeout(() => { setStage('reading'); playTone('pulse'); }, 420),
      window.setTimeout(() => { setStage('matching'); playTone('pulse'); }, 940),
      window.setTimeout(() => { setStage('ready'); setState('approved'); playTone('success'); }, 1560),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [state]);

  const start = () => {
    setStage('detecting');
    setState('scanning');
    playTone('start');
  };

  const reset = () => {
    setStage('ready');
    setState('ready');
    playTone('reset');
  };

  const progress = state === 'approved' ? 100 : stage === 'matching' ? 78 : stage === 'reading' ? 48 : stage === 'detecting' ? 18 : 0;

  return (
    <div className="reference-terminal relative mx-auto w-full max-w-[470px] overflow-hidden rounded-[1.45rem] border border-white/10 bg-[#11161c] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.38)] md:p-9">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(11,157,255,0.18),transparent_42%)]" />
      <div className="relative flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.2em] text-white/45">
        <span>FingPay terminal</span>
        <div className="flex items-center gap-2"><button type="button" onClick={() => setSoundEnabled((enabled) => !enabled)} className="rounded-full p-1.5 text-white/35 transition-colors hover:bg-white/10 hover:text-white" aria-label={soundEnabled ? 'Mute terminal sounds' : 'Enable terminal sounds'} aria-pressed={soundEnabled}>{soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}</button><span className={`rounded-full border px-2.5 py-1 tracking-[0.12em] ${state === 'approved' ? 'border-cyan-300/40 text-cyan-200' : state === 'scanning' ? 'border-cyan-300/30 text-cyan-200' : 'border-white/10 text-white/50'}`}>{state === 'approved' ? 'Approved' : state === 'scanning' ? 'Scanning' : 'Ready'}</span></div>
      </div>
      <div className="relative mt-7 flex items-end justify-between">
        <div><p className="text-sm text-white/45">St. Marien Hospital · Cafeteria</p><p className="mt-1 text-3xl font-semibold tracking-[-0.04em] text-white">$18.40</p></div>
        <div className="flex gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-white/35" /><span className="h-1.5 w-1.5 rounded-full bg-white/35" /><span className="h-1.5 w-1.5 rounded-full bg-[#1da1ff]" /></div>
      </div>
      <div className="relative mt-9 flex justify-center">
        <button type="button" onClick={() => state === 'approved' ? reset() : state === 'ready' && start()} disabled={state === 'scanning'} aria-label={state === 'approved' ? 'Reset terminal demo' : 'Scan fingerprint to pay'} className={`reference-scan-target relative flex h-44 w-44 items-center justify-center rounded-full border transition-all duration-300 ${state === 'scanning' ? 'border-[#23b5ff] bg-[#0b2838] shadow-[0_0_0_16px_rgba(35,181,255,0.07),0_0_55px_rgba(35,181,255,0.4)]' : state === 'approved' ? 'border-cyan-300 bg-cyan-300/10 shadow-[0_0_0_16px_rgba(35,181,255,0.06)]' : 'border-white/15 bg-[#15212c] hover:border-[#23b5ff]/70 hover:bg-[#193042]'}`}>
          {state === 'scanning' ? <><span className="reference-scan-ring absolute inset-2 rounded-full border border-cyan-300/60" /><span className="reference-scan-ring reference-scan-ring-delay absolute inset-5 rounded-full border border-cyan-300/35" /><span className="reference-scan-line absolute left-7 right-7 top-1/2 h-px bg-cyan-200 shadow-[0_0_16px_rgba(88,210,255,.95)]" /></> : null}
          {state === 'approved' ? <Check className="h-16 w-16 text-cyan-200" /> : <Fingerprint className={`h-16 w-16 ${state === 'scanning' ? 'reference-fingerprint-pulse text-cyan-200' : 'text-white/70'}`} strokeWidth={1.35} />}
        </button>
      </div>
      <div className="relative mt-7 text-center">
        <p className={`text-sm ${state === 'approved' ? 'text-cyan-200' : state === 'scanning' ? 'text-cyan-100' : 'text-white/60'}`}>{state === 'approved' ? 'Payment authorized — identity matched' : stageLabels[stage]}</p>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-gradient-to-r from-[#1da1ff] to-cyan-200 transition-[width] duration-300" style={{ width: `${progress}%` }} /></div>
        <div className="mt-3 grid grid-cols-3 text-[9px] uppercase tracking-[0.13em] text-white/25"><span className={stage === 'detecting' || stage === 'reading' || stage === 'matching' || state === 'approved' ? 'text-cyan-300/70' : ''}>Detect</span><span className={stage === 'reading' || stage === 'matching' || state === 'approved' ? 'text-cyan-300/70' : ''}>Read</span><span className={stage === 'matching' || state === 'approved' ? 'text-cyan-300/70' : ''}>Match</span></div>
        {state === 'approved' ? <button type="button" onClick={reset} className="mt-3 inline-flex items-center gap-1.5 text-xs text-white/40 transition-colors hover:text-white"><RotateCcw className="h-3 w-3" /> Reset demo</button> : <p className="mt-2 text-[10px] uppercase tracking-[0.18em] text-white/25">Illustrative product experience</p>}
      </div>
    </div>
  );
}
