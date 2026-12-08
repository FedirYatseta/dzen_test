/**
 * @vitest-environment jsdom
 */
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { AuthProvider } from '../../contexts/auth/index.ts'
import { LocaleProvider } from '../../contexts/locale/index.ts'
import LoginPage from './LoginPage.tsx'

const post = vi.hoisted(() => vi.fn(async (
  url: string,
  body: { username: string, password: string },
) => {
  if (
    url === '/api/auth/login'
    && body.username === 'admin@inventory.test'
    && body.password === 'inventory'
  ) {
    return { data: { token: 'session-token' } }
  }
  throw new Error('Invalid credentials')
}))

vi.mock('../../api/client.ts', () => ({
  api: { post },
}))

const renderLogin = () => {
  render(
    <LocaleProvider>
      <AuthProvider>
        <LoginPage />
      </AuthProvider>
    </LocaleProvider>,
  )
}

describe('sign-in', () => {
  afterEach(() => {
    cleanup()
    localStorage.clear()
    post.mockClear()
  })

  it('asks for a real email before it calls the API', async () => {
    const user = userEvent.setup()
    renderLogin()

    await user.click(screen.getByRole('button', { name: 'Войти' }))
    expect(screen.getByRole('alert').textContent).toBe('Заполните логин и пароль')
    expect(post).not.toHaveBeenCalled()

    await user.type(screen.getByLabelText('Email'), 'not-an-email')
    await user.type(screen.getByLabelText('Пароль'), 'inventory')
    await user.click(screen.getByRole('button', { name: 'Войти' }))

    expect(screen.getByRole('alert').textContent).toBe('Введите корректный email')
    expect(post).not.toHaveBeenCalled()
  })

  it('shows the password and stores a token after a valid sign-in', async () => {
    const user = userEvent.setup()
    renderLogin()
    const password = screen.getByLabelText('Пароль')

    await user.click(screen.getByRole('button', { name: 'Показать пароль' }))
    expect(password.getAttribute('type')).toBe('text')

    await user.type(screen.getByLabelText('Email'), 'admin@inventory.test')
    await user.type(password, 'inventory')
    await user.click(screen.getByRole('button', { name: 'Войти' }))

    expect(localStorage.getItem('inventory.token')).toBe('session-token')
  })

  it('shows an error when the password is rejected', async () => {
    const user = userEvent.setup()
    renderLogin()

    await user.type(screen.getByLabelText('Email'), 'admin@inventory.test')
    await user.type(screen.getByLabelText('Пароль'), 'wrong-password')
    await user.click(screen.getByRole('button', { name: 'Войти' }))

    expect(screen.getByRole('alert').textContent).toBe('Неверный логин или пароль')
    expect(localStorage.getItem('inventory.token')).toBeNull()
  })
})
