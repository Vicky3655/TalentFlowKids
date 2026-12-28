import React, { useEffect, useRef, useState } from 'react';
import { Delete, LayoutGrid, Lock, RotateCcw, Settings, ShieldCheck, X } from 'lucide-react';

export interface ToddlerParentSettings {
  childName: string;
  dailyLimitMinutes: number;
  autoSpeak: boolean;
  reduceMotion: boolean;
  dyslexiaFont: boolean;
}

interface CornerParentGearProps {
  onUnlocked: () => void;
}

const HOLD_DURATION_MS = 3000;
const PARENT_PIN = '1234';

export const CornerParentGear: React.FC<CornerParentGearProps> = ({ onUnlocked }) => {
  const [progress, setProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [tapHint, setTapHint] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);

  const stopHold = (completed = false) => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setHolding(false);
    setProgress(0);
    if (!completed && Date.now() - startTimeRef.current < 450 && startTimeRef.current > 0) {
      setTapHint(true);
      window.setTimeout(() => setTapHint(false), 2200);
    }
    startTimeRef.current = 0;
  };

  const startHold = () => {
    setTapHint(false);
    setHolding(true);
    startTimeRef.current = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min(1, elapsed / HOLD_DURATION_MS);
      setProgress(pct);
      if (pct >= 1) {
        stopHold(true);
        onUnlocked();
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - progress);

  return (
    <div className="relative flex items-center gap-3">
      {tapHint && (
        <span className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#10213F]">
          Hold 3 seconds for parents
        </span>
      )}
      <button
        type="button"
        onPointerDown={startHold}
        onPointerUp={() => stopHold(false)}
        onPointerLeave={() => holding && stopHold(false)}
        onPointerCancel={() => holding && stopHold(false)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            if (!holding) startHold();
          }
        }}
        onKeyUp={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            stopHold(false);
          }
        }}
        aria-label="Parent settings — hold for 3 seconds"
        title="Parents: hold for 3 seconds"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#10213F] select-none transition-colors hover:bg-[#F5F8FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FEB]"
      >
        <svg className="absolute inset-0 h-14 w-14 -rotate-90" viewBox="0 0 56 56" aria-hidden="true">
          <circle cx="28" cy="28" r={radius} fill="none" stroke="#CBD5E1" strokeWidth="3.5" />
          <circle
            cx="28"
            cy="28"
            r={radius}
            fill="none"
            stroke="#187A41"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <Settings className="h-5 w-5 text-[#10213F]" />
      </button>
    </div>
  );
};

interface ParentGateModalProps {
  isOpen: boolean;
  settings: ToddlerParentSettings;
  onSaveSettings: (next: ToddlerParentSettings) => void;
  onClose: () => void;
  onOpenGallery: () => void;
}

export const ParentGateModal: React.FC<ParentGateModalProps> = ({
  isOpen,
  settings,
  onSaveSettings,
  onClose,
  onOpenGallery,
}) => {
  const [stage, setStage] = useState<'pin' | 'settings' | 'billing-reverify'>('pin');
  const [pinInput, setPinInput] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [lockSeconds, setLockSeconds] = useState(0);
  const [pinError, setPinError] = useState<string | null>(null);

  const [draft, setDraft] = useState<ToddlerParentSettings>(settings);
  const [undoSnapshot, setUndoSnapshot] = useState<ToddlerParentSettings | null>(null);
  const [undoCountdown, setUndoCountdown] = useState(0);
  const [billingVerified, setBillingVerified] = useState(false);

  // Sync draft when opened
  useEffect(() => {
    if (isOpen) {
      setStage('pin');
      setPinInput('');
      setPinError(null);
      setDraft(settings);
      setBillingVerified(false);
    }
  }, [isOpen, settings]);

  // 60-second lockout timer after 3 wrong PINs
  useEffect(() => {
    if (lockSeconds <= 0) return;
    const timer = window.setInterval(() => {
      setLockSeconds((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [lockSeconds]);

  // 10-second Undo window timer
  useEffect(() => {
    if (undoCountdown <= 0) {
      setUndoSnapshot(null);
      return;
    }
    const timer = window.setInterval(() => {
      setUndoCountdown((s) => (s > 1 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [undoCountdown]);

  // 5-minute idle auto re-lock
  useEffect(() => {
    if (!isOpen || stage === 'pin') return;
    let idleTimer = window.setTimeout(() => {
      onClose();
    }, 5 * 60 * 1000);

    const resetIdle = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        onClose();
      }, 5 * 60 * 1000);
    };

    window.addEventListener('pointerdown', resetIdle);
    window.addEventListener('keydown', resetIdle);
    return () => {
      window.clearTimeout(idleTimer);
      window.removeEventListener('pointerdown', resetIdle);
      window.removeEventListener('keydown', resetIdle);
    };
  }, [isOpen, stage, onClose]);

  if (!isOpen) return null;

  const handleDigit = (digit: string) => {
    if (lockSeconds > 0) return;
    setPinError(null);
    const nextPin = (pinInput + digit).slice(0, 4);
    setPinInput(nextPin);

    if (nextPin.length === 4) {
      if (nextPin === PARENT_PIN) {
        setAttempts(0);
        setPinInput('');
        if (stage === 'billing-reverify') {
          setBillingVerified(true);
          setStage('settings');
        } else {
          setStage('settings');
        }
      } else {
        const nextAttempts = attempts + 1;
        setAttempts(nextAttempts);
        setPinInput('');
        if (nextAttempts >= 3) {
          setLockSeconds(60);
          setAttempts(0);
          setPinError('Three incorrect tries. Locked for 60 seconds.');
        } else {
          setPinError(`Incorrect PIN (${nextAttempts} of 3).`);
        }
      }
    }
  };

  const handleSave = () => {
    setUndoSnapshot(settings);
    onSaveSettings(draft);
    setUndoCountdown(10);
  };

  const handleUndo = () => {
    if (!undoSnapshot) return;
    setDraft(undoSnapshot);
    onSaveSettings(undoSnapshot);
    setUndoSnapshot(null);
    setUndoCountdown(0);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#10213F]/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Parent area"
    >
      <div className="w-full max-w-md overflow-hidden rounded-[28px] border border-slate-200 bg-white">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-[#187A41]" />
            <h2 className="text-lg font-bold text-[#10213F]">
              {stage === 'pin'
                ? 'Adult check'
                : stage === 'billing-reverify'
                ? 'Billing re-verification'
                : 'Parent settings'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Back to child app"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-[#4A5B78] hover:bg-[#F5F8FC] hover:text-[#10213F]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Stage 2 / Billing Re-Verify: PIN Keypad */}
        {(stage === 'pin' || stage === 'billing-reverify') && (
          <div className="p-6">
            <p className="text-center text-sm text-[#4A5B78]">
              {stage === 'billing-reverify'
                ? 'Re-enter your 4-digit parent PIN to manage billing.'
                : 'Enter your 4-digit parent PIN. Default code: 1234.'}
            </p>

            {/* 4 PIN Dots */}
            <div className="my-6 flex justify-center gap-4" aria-live="polite">
              {[0, 1, 2, 3].map((idx) => (
                <div
                  key={idx}
                  className={`h-4 w-4 rounded-full border-2 transition-colors ${
                    idx < pinInput.length
                      ? 'border-[#1F6FEB] bg-[#1F6FEB]'
                      : 'border-[#1F6FEB] bg-white'
                  }`}
                />
              ))}
            </div>

            {pinError && (
              <p className="mb-4 text-center text-xs font-semibold text-[#0A2A66]">
                {lockSeconds > 0 ? `Locked for ${lockSeconds} seconds.` : pinError}
              </p>
            )}

            {/* 3x4 Keypad */}
            <div className="mx-auto grid max-w-[264px] grid-cols-3 gap-3">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
                <button
                  key={d}
                  type="button"
                  disabled={lockSeconds > 0}
                  onClick={() => handleDigit(d)}
                  className="flex h-14 items-center justify-center rounded-2xl bg-[#F5F8FC] text-xl font-bold text-[#10213F] transition-colors hover:bg-[#E3EEFF] disabled:opacity-40"
                >
                  {d}
                </button>
              ))}
              <button
                type="button"
                onClick={onClose}
                className="flex h-14 items-center justify-center rounded-2xl text-xs font-semibold text-[#4A5B78] hover:bg-[#F5F8FC]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={lockSeconds > 0}
                onClick={() => handleDigit('0')}
                className="flex h-14 items-center justify-center rounded-2xl bg-[#F5F8FC] text-xl font-bold text-[#10213F] transition-colors hover:bg-[#E3EEFF] disabled:opacity-40"
              >
                0
              </button>
              <button
                type="button"
                disabled={lockSeconds > 0 || pinInput.length === 0}
                onClick={() => setPinInput((p) => p.slice(0, -1))}
                aria-label="Backspace"
                className="flex h-14 items-center justify-center rounded-2xl bg-[#F5F8FC] text-[#10213F] transition-colors hover:bg-[#E3EEFF] disabled:opacity-40"
              >
                <Delete className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}

        {/* Stage 3 & 4: Protected Settings & Save/Undo */}
        {stage === 'settings' && (
          <div className="flex flex-col gap-5 p-6">
            <div>
              <label htmlFor="child-name-input" className="block text-xs font-semibold text-[#4A5B78]">
                Learner name
              </label>
              <input
                id="child-name-input"
                type="text"
                value={draft.childName}
                onChange={(e) => setDraft((d) => ({ ...d, childName: e.target.value || 'Mia' }))}
                maxLength={20}
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-200 bg-[#F5F8FC] px-3.5 text-sm font-semibold text-[#10213F] focus:border-[#1F6FEB] focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-[#4A5B78]">Daily screen time limit</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {[20, 30, 45].map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    onClick={() => setDraft((d) => ({ ...d, dailyLimitMinutes: mins }))}
                    className={`h-11 rounded-xl border text-sm font-semibold transition-colors ${
                      draft.dailyLimitMinutes === mins
                        ? 'border-[#1F6FEB] bg-[#E3EEFF] text-[#0A2A66]'
                        : 'border-slate-200 bg-white text-[#4A5B78] hover:text-[#10213F]'
                    }`}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-[#F5F8FC] px-4">
              <label className="flex cursor-pointer items-center justify-between py-3">
                <div>
                  <div className="text-sm font-semibold text-[#10213F]">Teacher auto-speak</div>
                  <div className="text-xs text-[#4A5B78]">Read prompts aloud on screen entry</div>
                </div>
                <input
                  type="checkbox"
                  checked={draft.autoSpeak}
                  onChange={(e) => setDraft((d) => ({ ...d, autoSpeak: e.target.checked }))}
                  className="h-5 w-5 accent-[#187A41]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between py-3">
                <div>
                  <div className="text-sm font-semibold text-[#10213F]">Reduce motion</div>
                  <div className="text-xs text-[#4A5B78]">Keep breathing and buttons completely still</div>
                </div>
                <input
                  type="checkbox"
                  checked={draft.reduceMotion}
                  onChange={(e) => setDraft((d) => ({ ...d, reduceMotion: e.target.checked }))}
                  className="h-5 w-5 accent-[#187A41]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between py-3">
                <div>
                  <div className="text-sm font-semibold text-[#10213F]">Dyslexia-friendly Lexend</div>
                  <div className="text-xs text-[#4A5B78]">Wider letter spacing for teacher captions</div>
                </div>
                <input
                  type="checkbox"
                  checked={draft.dyslexiaFont}
                  onChange={(e) => setDraft((d) => ({ ...d, dyslexiaFont: e.target.checked }))}
                  className="h-5 w-5 accent-[#187A41]"
                />
              </label>
            </div>

            {/* Billing Re-Verify Row */}
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3">
              <div>
                <div className="text-sm font-semibold text-[#10213F]">Family subscription</div>
                <div className="text-xs text-[#4A5B78]">
                  {billingVerified ? 'Verified · Family Plan active' : 'Protected action'}
                </div>
              </div>
              {billingVerified ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#187A41]">
                  <ShieldCheck className="h-4 w-4" />
                  Verified
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setPinInput('');
                    setPinError(null);
                    setStage('billing-reverify');
                  }}
                  className="text-sm font-semibold text-[#187A41] hover:underline"
                >
                  Re-verify
                </button>
              )}
            </div>

            {/* 10s Undo Confirmation */}
            {undoSnapshot && undoCountdown > 0 && (
              <div className="flex items-center justify-between rounded-2xl bg-[#E3F6EA] px-4 py-3 text-sm text-[#10213F]">
                <span className="font-medium">
                  Saved ({draft.dailyLimitMinutes} min limit)
                </span>
                <button
                  type="button"
                  onClick={handleUndo}
                  className="inline-flex items-center gap-1 font-bold text-[#187A41] hover:underline"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Undo ({undoCountdown}s)
                </button>
              </div>
            )}

            {/* Save & Auto Re-Lock Footer */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={handleSave}
                className="h-12 rounded-xl bg-[#1F6FEB] text-sm font-bold text-white transition-colors hover:bg-[#0A2A66]"
              >
                Save changes
              </button>
              <button
                type="button"
                onClick={onClose}
                className="h-12 rounded-xl bg-[#E3F6EA] text-sm font-bold text-[#187A41] transition-colors hover:bg-[#cdecd9]"
              >
                Back &amp; lock
              </button>
            </div>

            {/* Link to Design System Gallery (Parent-only) */}
            <button
              type="button"
              onClick={onOpenGallery}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-[#4A5B78] hover:border-[#1F6FEB] hover:text-[#10213F]"
            >
              <LayoutGrid className="h-4 w-4" />
              Open Design System &amp; Template Gallery
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
