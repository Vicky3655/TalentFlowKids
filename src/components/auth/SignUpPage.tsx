import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Palette,
  Sprout,
  UserCheck,
} from 'lucide-react';
import {
  FamilyAccount,
  LearnerAgeBand,
  saveAccount,
  signInReturningAccount,
} from '../../utils/familySession';
import { TalentFarmLogo } from '../TalentFarmLogo';
import {
  FlatButterflyIllustration,
  FlatFrogIllustration,
  SeedlingAvatar,
} from '../toddler/BotanicalIllustrations';

interface SignUpPageProps {
  existingAccount: FamilyAccount | null;
  onAuthenticated: (account: FamilyAccount) => void;
  onOpenDesignSystem: () => void;
}

const AGE_OPTIONS: { id: LearnerAgeBand; label: string; hint: string }[] = [
  { id: '2-3', label: '2–3 yrs', hint: 'Circle time' },
  { id: '4-5', label: '4–5 yrs', hint: 'Letters & math' },
  { id: '6+', label: '6+ yrs', hint: 'Riddles' },
];

export const SignUpPage: React.FC<SignUpPageProps> = ({
  existingAccount,
  onAuthenticated,
  onOpenDesignSystem,
}) => {
  const [authTab, setAuthTab] = useState<'signup' | 'returning'>(
    existingAccount ? 'returning' : 'signup'
  );

  const [parentName, setParentName] = useState(existingAccount?.parentName || '');
  const [email, setEmail] = useState(existingAccount?.email || '');
  const [childName, setChildName] = useState(existingAccount?.childName || 'Mia');
  const [ageBand, setAgeBand] = useState<LearnerAgeBand>(existingAccount?.ageBand || '4-5');
  const [dailyLimitMinutes, setDailyLimitMinutes] = useState<number>(
    existingAccount?.dailyLimitMinutes || 30
  );
  const [autoSpeak, setAutoSpeak] = useState(existingAccount?.autoSpeak || false);
  const [reduceMotion, setReduceMotion] = useState(existingAccount?.reduceMotion || false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanParent = parentName.trim();
    const cleanEmail = email.trim();
    const cleanChild = childName.trim();

    if (cleanParent.length < 2) {
      setErrorMsg('Please enter a parent or guardian name.');
      return;
    }
    if (!cleanEmail.includes('@') || !cleanEmail.includes('.')) {
      setErrorMsg('Please enter a valid family email address.');
      return;
    }
    if (cleanChild.length < 1) {
      setErrorMsg("Please enter your learner's first name.");
      return;
    }

    setErrorMsg(null);
    const nextAccount: FamilyAccount = {
      id: `family-${Date.now()}`,
      parentName: cleanParent,
      email: cleanEmail,
      childName: cleanChild,
      ageBand,
      dailyLimitMinutes,
      autoSpeak,
      reduceMotion,
      dyslexiaFont: existingAccount?.dyslexiaFont || false,
      signedIn: true,
      createdAt: new Date().toISOString(),
    };
    saveAccount(nextAccount);
    onAuthenticated(nextAccount);
  };

  const handleContinueReturning = () => {
    const resumed = signInReturningAccount();
    if (resumed) {
      onAuthenticated(resumed);
    }
  };

  return (
    <div className="min-h-screen bg-[#E3EEFF] text-[#10213F]">
      <header className="border-b border-[#C7DCFF] bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[680px] items-center justify-between gap-4 px-4 py-3.5 sm:px-6 xl:max-w-[1200px] xl:px-8">
          <TalentFarmLogo size="sm" />

          <button
            type="button"
            onClick={onOpenDesignSystem}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#C7DCFF] bg-[#F5F8FC] px-3.5 text-xs font-bold text-[#4A5B78] transition-colors hover:border-[#1F6FEB] hover:text-[#10213F] whitespace-nowrap shrink-0"
          >
            <Palette className="h-3.5 w-3.5 text-[#1F6FEB]" />
            <span>Design System</span>
          </button>
        </div>
      </header>

      {/* Tablet matches Mobile stacked flow (< xl); Desktop splits 5/7 */}
      <main className="mx-auto grid max-w-[680px] grid-cols-1 items-start gap-6 px-4 py-6 sm:px-6 xl:max-w-[1200px] xl:grid-cols-12 xl:gap-8 xl:px-8 xl:py-10">
        {/* Sign Up / Returning Family Card First on Mobile & Tablet for Quick Access */}
        <section className="order-1 xl:order-2 xl:col-span-7">
          <div className="rounded-[24px] border-2 border-[#C7DCFF] bg-white p-5 sm:p-6">
            {existingAccount && (
              <div
                className="mb-5 grid grid-cols-2 gap-2 rounded-2xl bg-[#F5F8FC] p-1.5"
                role="tablist"
                aria-label="Account options"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={authTab === 'returning'}
                  onClick={() => {
                    setErrorMsg(null);
                    setAuthTab('returning');
                  }}
                  className={`h-10 rounded-xl text-xs font-bold transition-colors sm:text-sm ${
                    authTab === 'returning'
                      ? 'bg-[#1F6FEB] text-white'
                      : 'text-[#4A5B78] hover:text-[#10213F]'
                  }`}
                >
                  Returning Family
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authTab === 'signup'}
                  onClick={() => {
                    setErrorMsg(null);
                    setAuthTab('signup');
                  }}
                  className={`h-10 rounded-xl text-xs font-bold transition-colors sm:text-sm ${
                    authTab === 'signup'
                      ? 'bg-[#187A41] text-white'
                      : 'text-[#4A5B78] hover:text-[#10213F]'
                  }`}
                >
                  New Sign Up
                </button>
              </div>
            )}

            {authTab === 'returning' && existingAccount ? (
              <div className="space-y-5">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#187A41]">
                    Welcome Back
                  </p>
                  <h2
                    className="mt-1 text-xl font-bold text-[#10213F] sm:text-2xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Continue {existingAccount.childName}&apos;s garden
                  </h2>
                  <p className="mt-1 text-xs text-[#4A5B78] sm:text-sm">
                    Signed up by {existingAccount.parentName} ({existingAccount.email})
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-[#187A41] bg-[#E3F6EA] p-4">
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#187A41] text-white">
                      <UserCheck className="h-6 w-6" />
                    </span>
                    <div>
                      <div className="text-base font-bold text-[#10213F] sm:text-lg">
                        {existingAccount.childName}
                      </div>
                      <div className="text-xs font-semibold text-[#187A41]">
                        Ages {existingAccount.ageBand} · {existingAccount.dailyLimitMinutes} min daily goal
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={handleContinueReturning}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#1F6FEB] px-5 text-sm font-bold text-white transition-colors hover:bg-[#0A2A66]"
                  >
                    <span>Enter Dashboard</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthTab('signup')}
                    className="inline-flex h-12 items-center justify-center rounded-2xl border-2 border-[#C7DCFF] bg-white px-4 text-xs font-bold text-[#0A2A66] transition-colors hover:bg-[#F5F8FC] sm:text-sm"
                  >
                    Create New Profile
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCreateAccount} className="space-y-4" noValidate>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#187A41]">
                    Family Sign Up
                  </p>
                  <h2
                    className="mt-1 text-xl font-bold text-[#10213F] sm:text-2xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Create your Talent Farm account
                  </h2>
                  <p className="mt-1 text-xs text-[#4A5B78] sm:text-sm">
                    Personalize Ms. Clover&apos;s voice, calm daily goal, and progress tracking.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="signup-parent-name"
                      className="block text-xs font-bold text-[#4A5B78]"
                    >
                      Parent or guardian name
                    </label>
                    <input
                      id="signup-parent-name"
                      type="text"
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="e.g. Sarah Johnson"
                      required
                      className="mt-1.5 h-11 w-full rounded-xl border-2 border-[#C7DCFF] bg-[#F5F8FC] px-3.5 text-sm font-semibold text-[#10213F] placeholder:text-[#64748B] focus:border-[#1F6FEB] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="signup-email"
                      className="block text-xs font-bold text-[#4A5B78]"
                    >
                      Family email
                    </label>
                    <input
                      id="signup-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="parent@example.com"
                      required
                      className="mt-1.5 h-11 w-full rounded-xl border-2 border-[#C7DCFF] bg-[#F5F8FC] px-3.5 text-sm font-semibold text-[#10213F] placeholder:text-[#64748B] focus:border-[#1F6FEB] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="signup-child-name"
                      className="block text-xs font-bold text-[#4A5B78]"
                    >
                      Learner&apos;s first name
                    </label>
                    <input
                      id="signup-child-name"
                      type="text"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      maxLength={24}
                      placeholder="Mia"
                      required
                      className="mt-1.5 h-11 w-full rounded-xl border-2 border-[#C7DCFF] bg-[#F5F8FC] px-3.5 text-sm font-semibold text-[#10213F] placeholder:text-[#64748B] focus:border-[#187A41] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-bold text-[#4A5B78]">
                      Daily calm screen limit
                    </span>
                    <div className="mt-1.5 grid grid-cols-3 gap-2">
                      {[20, 30, 45].map((mins) => {
                        const active = dailyLimitMinutes === mins;
                        return (
                          <button
                            key={mins}
                            type="button"
                            onClick={() => setDailyLimitMinutes(mins)}
                            className={`h-11 rounded-xl border-2 text-xs font-bold tabular-nums transition-colors sm:text-sm ${
                              active
                                ? 'border-[#1F6FEB] bg-[#E3EEFF] text-[#0A2A66]'
                                : 'border-[#C7DCFF] bg-white text-[#4A5B78] hover:text-[#10213F]'
                            }`}
                          >
                            {mins}m
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Learner Age Selection Grid */}
                <div>
                  <span className="block text-xs font-bold text-[#4A5B78]">
                    Learner stage
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5 sm:gap-2">
                    {AGE_OPTIONS.map((opt) => {
                      const active = ageBand === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAgeBand(opt.id)}
                          className={`flex flex-col items-start rounded-xl border-2 px-2.5 py-2 text-left transition-colors sm:px-3 sm:py-2.5 ${
                            active
                              ? 'border-[#187A41] bg-[#E3F6EA] text-[#10213F]'
                              : 'border-[#C7DCFF] bg-[#F8FAFC] text-[#4A5B78] hover:bg-white'
                          }`}
                        >
                          <span className="flex w-full items-center justify-between gap-1 text-xs font-bold text-[#10213F] sm:text-sm">
                            <span className="truncate">{opt.label}</span>
                            {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#187A41]" />}
                          </span>
                          <span className="mt-0.5 truncate w-full text-[10px] text-[#4A5B78] sm:text-[11px]">
                            {opt.hint}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Calm Accessibility Toggles */}
                <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-[#C7DCFF] bg-[#F5F8FC] p-3">
                  <label className="flex cursor-pointer items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[#10213F] sm:text-sm">Auto-speak</div>
                      <div className="truncate text-[10px] text-[#4A5B78] sm:text-[11px]">Reads aloud</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={autoSpeak}
                      onChange={(e) => setAutoSpeak(e.target.checked)}
                      className="h-4 w-4 shrink-0 accent-[#187A41]"
                    />
                  </label>

                  <label className="flex cursor-pointer items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-[#10213F] sm:text-sm">Reduce motion</div>
                      <div className="truncate text-[10px] text-[#4A5B78] sm:text-[11px]">Still UI</div>
                    </div>
                    <input
                      type="checkbox"
                      checked={reduceMotion}
                      onChange={(e) => setReduceMotion(e.target.checked)}
                      className="h-4 w-4 shrink-0 accent-[#187A41]"
                    />
                  </label>
                </div>

                {errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900 sm:text-sm"
                  >
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#187A41] px-5 text-sm font-bold text-white transition-colors hover:bg-[#136234] sm:text-base"
                >
                  <span>Create Account &amp; Enter Meadow</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </section>

        {/* Botanical Program Highlights Grid */}
        <section className="order-2 xl:order-1 xl:col-span-5">
          <div className="rounded-[24px] border-2 border-[#C7DCFF] bg-white p-5 sm:p-6">
            <div className="flex items-center gap-3.5">
              <SeedlingAvatar size={52} />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#187A41]">
                  Calm Family Learning Garden
                </p>
                <h1
                  className="mt-0.5 text-xl font-bold tracking-tight text-[#10213F] sm:text-2xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Grow curious minds gently.
                </h1>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3 xl:grid-cols-1">
              <div className="flex items-start gap-3 rounded-2xl bg-[#F5F8FC] p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E3F6EA] text-[#187A41]">
                  <BookOpen className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-bold text-[#10213F] sm:text-sm">
                    57 Circle Time Rhymes
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#4A5B78]">
                    Musical melodies guided by Ms. Clover.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-[#F5F8FC] p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E3EEFF] text-[#1F6FEB]">
                  <Sprout className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-bold text-[#10213F] sm:text-sm">
                    A–Z Tracing &amp; Counting
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#4A5B78]">
                    Guided strokes for letters &amp; numbers.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl bg-[#F5F8FC] p-3.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#E3F6EA] text-[#187A41]">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <div className="text-xs font-bold text-[#10213F] sm:text-sm">
                    288 Weekly Riddles
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#4A5B78]">
                    Visitation streaks &amp; graded awards.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-[#C7DCFF] bg-[#F8FAFC] px-4 py-2.5">
              <div className="flex items-center gap-2.5" aria-hidden="true">
                <FlatFrogIllustration size={40} />
                <FlatButterflyIllustration size={36} />
              </div>
              <p className="max-w-[210px] text-right text-[11px] font-medium text-[#4A5B78]">
                Ad-free, calm screen pacing, and parent-gated limits.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};
