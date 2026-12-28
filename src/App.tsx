import { useCallback, useState } from 'react';
import { DesignSystemGallery } from './components/DesignSystemGallery';
import { LoadingStage } from './components/LoadingStage';
import { SignUpPage } from './components/auth/SignUpPage';
import { ToddlerParentSettings } from './components/toddler/ParentGateFlow';
import { ToddlerApp } from './components/toddler/ToddlerApp';
import {
  FamilyAccount,
  loadAccount,
  signOutAccount,
  updateAccountSettings,
} from './utils/familySession';

type AppView =
  | 'signup'
  | 'loading-dashboard'
  | 'dashboard'
  | 'loading-progress'
  | 'progress'
  | 'gallery';

export default function App() {
  const [account, setAccount] = useState<FamilyAccount | null>(() => loadAccount());
  const [view, setView] = useState<AppView>(() => {
    const existing = loadAccount();
    return existing && existing.signedIn ? 'dashboard' : 'signup';
  });

  const handleAuthenticated = useCallback((nextAccount: FamilyAccount) => {
    setAccount(nextAccount);
    setView('loading-dashboard');
  }, []);

  const handleCompleteDashboardLoad = useCallback(() => {
    setView('dashboard');
  }, []);

  const handleRequestProgress = useCallback(() => {
    setView('loading-progress');
  }, []);

  const handleCompleteProgressLoad = useCallback(() => {
    setView('progress');
  }, []);

  const handleUpdateSettings = useCallback((next: ToddlerParentSettings) => {
    const updated = updateAccountSettings(next);
    if (updated) {
      setAccount(updated);
    }
  }, []);

  const handleSignOut = useCallback(() => {
    const signedOut = signOutAccount();
    setAccount(signedOut);
    setView('signup');
  }, []);

  if (view === 'gallery') {
    return (
      <DesignSystemGallery
        onOpenToddlerApp={() => {
          setView(account && account.signedIn ? 'dashboard' : 'signup');
        }}
      />
    );
  }

  if (view === 'signup' || !account || !account.signedIn) {
    return (
      <SignUpPage
        existingAccount={account}
        onAuthenticated={handleAuthenticated}
        onOpenDesignSystem={() => setView('gallery')}
      />
    );
  }

  if (view === 'loading-dashboard') {
    return (
      <LoadingStage
        target="dashboard"
        childName={account.childName}
        reduceMotion={account.reduceMotion}
        onComplete={handleCompleteDashboardLoad}
      />
    );
  }

  if (view === 'loading-progress') {
    return (
      <LoadingStage
        target="progress"
        childName={account.childName}
        reduceMotion={account.reduceMotion}
        onComplete={handleCompleteProgressLoad}
      />
    );
  }

  return (
    <ToddlerApp
      account={account}
      initialScreen={view === 'progress' ? 'progress' : 'home'}
      onRequestProgress={handleRequestProgress}
      onUpdateAccountSettings={handleUpdateSettings}
      onSignOut={handleSignOut}
      onOpenDesignSystem={() => setView('gallery')}
    />
  );
}
