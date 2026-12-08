import React, { useEffect, useId, useRef, useState } from 'react';
import styles from './RegistrationForm.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function RegistrationForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const consentRef = useRef(null);
  const statusRef = useRef(null);

  const id = useId();
  const nameId = `${id}-name`;
  const emailId = `${id}-email`;
  const consentId = `${id}-consent`;
  const nameErrorId = `${id}-name-error`;
  const emailErrorId = `${id}-email-error`;
  const consentErrorId = `${id}-consent-error`;

  useEffect(() => {
    if (submitted) {
      statusRef.current?.focus();
    }
  }, [submitted]);

  function validate() {
    const nextErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.name = 'Enter your full name (at least 2 characters).';
    }

    if (!EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address, for example alex@example.com.';
    }

    if (!consent) {
      nextErrors.consent = 'Please agree to receive menu updates.';
    }

    return nextErrors;
  }

  function clearError(field) {
    setErrors((current) => {
      if (!current[field]) {
        return current;
      }

      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);

      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else {
        consentRef.current?.focus();
      }

      return;
    }

    setSubmitted(true);
    setFullName('');
    setEmail('');
    setConsent(false);
    setErrors({});
  }

  return (
    <section id="registration" className={styles.section} aria-labelledby="registration-title">
      <div className={styles.panel}>
        <div className={styles.copy}>
          <h2 id="registration-title" className={styles.title}>
            Join the table. Get seasonal menu updates.
          </h2>
        </div>

        <form className={styles.form} noValidate onSubmit={handleSubmit} aria-label="Menu updates registration">
          <div className={styles.field}>
            <label className={styles.label} htmlFor={nameId}>
              Full name
            </label>
            <input
              ref={nameRef}
              className={styles.input}
              id={nameId}
              name="fullName"
              type="text"
              autoComplete="name"
              value={fullName}
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? nameErrorId : undefined}
              placeholder="Your full name"
              onChange={(event) => {
                setFullName(event.target.value);
                clearError('name');
                setSubmitted(false);
              }}
            />
            {errors.name ? (
              <p className={styles.error} id={nameErrorId} role="alert">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor={emailId}>
              Email address
            </label>
            <input
              ref={emailRef}
              className={styles.input}
              id={emailId}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? emailErrorId : undefined}
              placeholder="you@example.com"
              onChange={(event) => {
                setEmail(event.target.value);
                clearError('email');
                setSubmitted(false);
              }}
            />
            {errors.email ? (
              <p className={styles.error} id={emailErrorId} role="alert">
                {errors.email}
              </p>
            ) : null}
          </div>

          <div className={styles.field}>
            <div className={styles.consentRow}>
              <input
                ref={consentRef}
                id={consentId}
                name="consent"
                type="checkbox"
                checked={consent}
                required
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? consentErrorId : undefined}
                onChange={(event) => {
                  setConsent(event.target.checked);
                  clearError('consent');
                  setSubmitted(false);
                }}
              />
              <label className={styles.consentLabel} htmlFor={consentId}>
                I agree to receive menu updates.
              </label>
            </div>
            {errors.consent ? (
              <p className={styles.error} id={consentErrorId} role="alert">
                {errors.consent}
              </p>
            ) : null}
          </div>

          <button className={styles.submit} type="submit">
            Register
          </button>

          {submitted ? (
            <p ref={statusRef} className={styles.success} role="status" tabIndex={-1}>
              Thanks for registering for menu updates.
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
