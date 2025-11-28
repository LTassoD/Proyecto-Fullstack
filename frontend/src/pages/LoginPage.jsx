import { useState } from 'react';
import AuthTemplate from '../components/templates/AuthTemplate';
import LoginForm from '../components/molecules/LoginForm';
import { useAuth } from '../components/AuthProvider';

export default function LoginPage() {
  const { login } = useAuth();
  const [error, setError] = useState(null);

  const handleLogin = async (email, password) => {
    try {
      setError(null);
      await login(email, password);
    } catch (err) {
      setError(err.message || 'Error al iniciar sesión');
    }
  };

  return (
    <AuthTemplate title="Iniciar sesión">
      <LoginForm onSubmit={handleLogin} error={error} />
    </AuthTemplate>
  );
}
