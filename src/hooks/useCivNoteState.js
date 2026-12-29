import { useEffect, useState } from 'react';
import { loadState, saveState, clearState } from '../utils/storage';

export function useCivNoteState() {
  const [state, setState] = useState(loadState);
  const [storageError, setStorageError] = useState(null);

  useEffect(() => {
    const res = saveState(state);
    if (!res.ok) {
      setStorageError(res.error);
    } else if (storageError) {
      setStorageError(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme || 'light');
  }, [state.theme]);

  const resetState = () => {
    const fresh = clearState();
    setState(fresh);
    setStorageError(null);
  };

  const importState = (nextState) => {
    setState(nextState);
    setStorageError(null);
  };

  return [state, setState, resetState, storageError, () => setStorageError(null), importState];
}
