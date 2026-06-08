import { useState } from 'react';
import './App.css';

const initialFormState = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
};

const initialVersionState = {
  versionName: '',
  notes: '',
};

function App() {
  const [page, setPage] = useState('auth');
  const [mode, setMode] = useState('login');
  const [formData, setFormData] = useState(initialFormState);
  const [versionData, setVersionData] = useState(initialVersionState);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleVersionChange = (event) => {
    const { name, value } = event.target;
    setVersionData((current) => ({ ...current, [name]: value }));
  };

  const validate = () => {
    const validationErrors = {};

    if (mode === 'signup' && !formData.name.trim()) {
      validationErrors.name = 'Name is required.';
    }

    if (!formData.email.trim()) {
      validationErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      validationErrors.email = 'Enter a valid email address.';
    }

    if (!formData.password) {
      validationErrors.password = 'Password is required.';
    } else if (formData.password.length < 6) {
      validationErrors.password = 'Password must be at least 6 characters.';
    }

    if (mode === 'signup') {
      if (!formData.confirmPassword) {
        validationErrors.confirmPassword = 'Please confirm your password.';
      } else if (formData.password !== formData.confirmPassword) {
        validationErrors.confirmPassword = 'Passwords do not match.';
      }
    }

    return validationErrors;
  };

  const validateVersion = () => {
    const validationErrors = {};

    if (!versionData.versionName.trim()) {
      validationErrors.versionName = 'Version name is required.';
    }

    if (!versionData.notes.trim()) {
      validationErrors.notes = 'Notes are required.';
    }

    return validationErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMessage('');
      return;
    }

    setErrors({});
    setMessage(
      mode === 'login'
        ? `Logged in successfully as ${formData.email}.`
        : `Account created for ${formData.name || formData.email}.`
    );
    setFormData(initialFormState);
  };

  const handleVersionSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateVersion();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setMessage('');
      return;
    }

    setErrors({});
    setMessage(`New version “${versionData.versionName}” created successfully.`);
    setVersionData(initialVersionState);
  };

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setFormData(initialFormState);
    setErrors({});
    setMessage('');
  };

  const openVersionPage = () => {
    setPage('version');
    setErrors({});
    setMessage('');
  };

  const openAuthPage = () => {
    setPage('auth');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="App">
      <div className="left-name-display">
        Dhiya
        <img
          className="name-smiley"
          src="https://img.icons8.com/emoji/96/smiling-face-with-smiling-eyes.png"
          alt="smiley"
        />
      </div>
      
      <div className="profile-badge">
        <img
          src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80"
          alt="Profile"
        />
        <div className="profile-text">
          <span>Hello there,</span>
          <strong>Welcome to Your Profile Page</strong>
        </div>
      </div>

      {page === 'auth' ? (
        <div className="auth-card">
          <div className="auth-header">
            <h1>{mode === 'login' ? 'Welcome Back' : 'Create Your Account'}</h1>
            <p>
              {mode === 'login'
                ? 'Use your email and password to sign in.'
                : 'Use the form below to create a new account.'}
            </p>
          </div>

          <div className="auth-toggle">
            <button
              type="button"
              className={mode === 'login' ? 'active' : ''}
              onClick={() => switchMode('login')}
            >
              Login
            </button>
            <button
              type="button"
              className={mode === 'signup' ? 'active' : ''}
              onClick={() => switchMode('signup')}
            >
              Sign Up
            </button>
          </div>

          {message && <div className="auth-message">{message}</div>}

          <form className="auth-form" onSubmit={handleSubmit} noValidate>
            {mode === 'signup' && (
              <label className="form-field">
                <span>Name</span>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </label>
            )}

            <label className="form-field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </label>

            <label className="form-field">
              <span>Password</span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
              />
              {errors.password && <span className="field-error">{errors.password}</span>}
            </label>

            {mode === 'signup' && (
              <label className="form-field">
                <span>Confirm Password</span>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Repeat your password"
                />
                {errors.confirmPassword && (
                  <span className="field-error">{errors.confirmPassword}</span>
                )}
              </label>
            )}

            <button className="form-submit" type="submit">
              {mode === 'login' ? 'Log in' : 'Create account'}
            </button>
          </form>

          <div className="version-link-row">
            <p>Need a new version page?</p>
            <button className="link-button" type="button" onClick={openVersionPage}>
              Create new version
            </button>
          </div>
        </div>
      ) : (
        <div className="version-card">
          <div className="version-header">
            <h1>Create a New Version</h1>
            <p>Use this page to add a version label and notes for the next release.</p>
          </div>

          {message && <div className="auth-message">{message}</div>}

          <form className="version-form" onSubmit={handleVersionSubmit} noValidate>
            <label className="form-field">
              <span>Version Name</span>
              <input
                type="text"
                name="versionName"
                value={versionData.versionName}
                onChange={handleVersionChange}
                placeholder="e.g. v2.0.0"
              />
              {errors.versionName && <span className="field-error">{errors.versionName}</span>}
            </label>

            <label className="form-field">
              <span>Release Notes</span>
              <textarea
                name="notes"
                value={versionData.notes}
                onChange={handleVersionChange}
                placeholder="Describe what changed in this version."
                rows="5"
              />
              {errors.notes && <span className="field-error">{errors.notes}</span>}
            </label>

            <button className="form-submit" type="submit">
              Create version
            </button>
          </form>

          <button className="back-button" type="button" onClick={openAuthPage}>
            Back to login / sign up
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
