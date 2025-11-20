import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import LoginPage from '../src/pages/LoginPage';
import { AuthProvider } from '../src/components/AuthProvider';

vi.mock('../src/components/AuthProvider', async () => {
  const actual = await vi.importActual('../src/components/AuthProvider');
  return {
    ...actual,
    useAuth: () => ({ login: vi.fn() })
  };
});

describe('LoginPage', () => {
  it('renderiza campos de login', () => {
    render(
      <BrowserRouter>
        <AuthProvider>
          <LoginPage />
        </AuthProvider>
      </BrowserRouter>
    );
    expect(screen.getByLabelText(/Email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Contraseña/i)).toBeInTheDocument();
  });
});
