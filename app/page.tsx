'use client'

import { useState, useRef, useCallback } from 'react'

export default function WaitlistPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [nameError, setNameError] = useState('')
  const [emailError, setEmailError] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)

  const triggerShake = (el: HTMLInputElement | null) => {
    if (!el) return
    el.classList.remove('shake')
    void el.offsetWidth // reflow to restart animation
    el.classList.add('shake')
    el.addEventListener('animationend', () => el.classList.remove('shake'), { once: true })
  }

  const validate = useCallback(() => {
    let valid = true

    if (!name.trim()) {
      setNameError('This field is required.')
      triggerShake(nameRef.current)
      valid = false
    } else {
      setNameError('')
    }

    if (!email.trim()) {
      setEmailError('This field is required.')
      triggerShake(emailRef.current)
      valid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Enter a valid email address.')
      triggerShake(emailRef.current)
      valid = false
    } else {
      setEmailError('')
    }

    return valid
  }, [name, email])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    await new Promise<void>(r => setTimeout(r, 1500))
    setLoading(false)
    setSuccess(true)
  }

  return (
    <div className="waitlist-page">
      <div className="waitlist-card">
        <h1 className="waitlist-heading">You Missed a Call. They Called a Competitor.</h1>
        <p className="waitlist-tagline">
          Get early access to the AI voice receptionist that answers every call, 24/7 — before your competition does.
        </p>

        {success ? (
          <div className="waitlist-success">
            <svg
              className="waitlist-success-icon"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="waitlist-success-text">You&apos;re on the list.</p>
            <p className="waitlist-success-sub">
              We&apos;ll reach out when your spot opens. Check your inbox for a confirmation.
            </p>
          </div>
        ) : (
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <div className="waitlist-field">
              <label className="waitlist-label" htmlFor="name">
                Your Name
              </label>
              <input
                id="name"
                ref={nameRef}
                className={`waitlist-input${nameError ? ' error' : ''}`}
                type="text"
                placeholder="Jane Smith"
                value={name}
                onChange={e => {
                  setName(e.target.value)
                  if (nameError) setNameError('')
                }}
                autoComplete="name"
              />
              {nameError && <p className="waitlist-error-msg">{nameError}</p>}
            </div>

            <div className="waitlist-field">
              <label className="waitlist-label" htmlFor="email">
                Work Email
              </label>
              <input
                id="email"
                ref={emailRef}
                className={`waitlist-input${emailError ? ' error' : ''}`}
                type="email"
                placeholder="jane@yourbusiness.com"
                value={email}
                onChange={e => {
                  setEmail(e.target.value)
                  if (emailError) setEmailError('')
                }}
                autoComplete="email"
              />
              {emailError && <p className="waitlist-error-msg">{emailError}</p>}
            </div>

            <button
              type="submit"
              className={`waitlist-cta${loading ? ' loading' : ''}`}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner" />
                  Joining...
                </>
              ) : (
                'Join the Waitlist'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
