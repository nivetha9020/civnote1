import { useEffect, useState, useCallback } from 'react';

const SYNC_KEY = 'civnote_last_sync_v1';

export function useNetworkSync(onSyncComplete) {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [syncState, setSyncState] = useState('idle'); // 'idle' | 'syncing' | 'synced'
  const [lastSyncedAt, setLastSyncedAt] = useState(() => {
    try {
      return localStorage.getItem(SYNC_KEY) || null;
    } catch {
      return null;
    }
  });

  const runSync = useCallback(() => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) return;
    setSyncState('syncing');
    setTimeout(() => {
      const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      try {
        localStorage.setItem(SYNC_KEY, ts);
      } catch {
        // Ignore storage error
      }
      setLastSyncedAt(ts);
      setSyncState('synced');
      if (onSyncComplete) onSyncComplete(ts);
      setTimeout(() => setSyncState('idle'), 2600);
    }, 900);
  }, [onSyncComplete]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      runSync();
    };
    const handleOffline = () => {
      setIsOnline(false);
      setSyncState('idle');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [runSync]);

  return { isOnline, syncState, lastSyncedAt, runSync };
}
