function AuthForm({
  authMode,
  authForm,
  authLoading,
  user,
  onAuthModeChange,
  onAuthFormChange,
  onSubmit,
}) {
  if (user) {
    return (
      <div className="panel auth-panel">
        <h2>Account</h2>
        <p>You are logged in as {user.name}.</p>
        <p className="hint">
          You can now save favorites, submit requests, and view your dashboard.
        </p>
      </div>
    )
  }

  return (
    <form className="panel auth-panel" onSubmit={onSubmit}>
      <div className="section-title">
        <h2>{authMode === 'login' ? 'Login' : 'Signup'}</h2>
        <button
          type="button"
          disabled={authLoading}
          onClick={() => onAuthModeChange(authMode === 'login' ? 'signup' : 'login')}
        >
          Use {authMode === 'login' ? 'Signup' : 'Login'}
        </button>
      </div>
      {authMode === 'signup' && (
        <input
          placeholder="Name"
          autoComplete="name"
          required
          value={authForm.name}
          onChange={(event) => onAuthFormChange({ ...authForm, name: event.target.value })}
        />
      )}
      <input
        placeholder="Email"
        type="email"
        autoComplete="email"
        required
        value={authForm.email}
        onChange={(event) => onAuthFormChange({ ...authForm, email: event.target.value })}
      />
      <input
        placeholder="Password"
        type="password"
        autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
        required
        value={authForm.password}
        onChange={(event) => onAuthFormChange({ ...authForm, password: event.target.value })}
      />
      <button disabled={authLoading}>
        {authLoading
          ? authMode === 'login'
            ? 'Logging in...'
            : 'Creating account...'
          : authMode === 'login'
            ? 'Login'
            : 'Create Account'}
      </button>
      <p className="hint">
        {authMode === 'login'
          ? 'Use your email and password to continue.'
          : 'Create an account first, then you can save rentals and submit requests.'}
      </p>
      <p className="hint">Seed admin: admin@rentalscout.test / admin123</p>
    </form>
  )
}

export default AuthForm
