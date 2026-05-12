import { useEffect } from 'react';
import { useUserStore } from '@/store/userStore';
import { getLocalToken, getLocalUser } from '@/utils/auth';
import './app.scss';

export default function App({ children }: { children: React.ReactNode }) {
  const { setAuth } = useUserStore();

  useEffect(() => {
    const token = getLocalToken();
    const user = getLocalUser();
    if (token && user) {
      setAuth(token, user);
    }
  }, [setAuth]);

  return <>{children}</>;
}
