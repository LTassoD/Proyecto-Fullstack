import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../components/AuthProvider';

export default function RoleLanding() {
  const { appRole } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (appRole === 'superadmin') navigate('/superadmin', { replace: true });
    else if (appRole === 'coordinador') navigate('/coordinador', { replace: true });
    else navigate('/ejecutivo', { replace: true });
  }, [appRole, navigate]);

  return null;
}
