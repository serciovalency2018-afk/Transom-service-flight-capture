
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setErrorMessage("");

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) {
        setErrorMessage(error.message);
        return;
      }

      router.replace("/departments");
    } catch {
      setErrorMessage("Unable to connect. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="background-overlay" />

      <header className="top-bar">
        <div className="brand">
          <div className="brand-name">
            TR<span>A</span>NSOM
          </div>
          <div className="brand-subtitle">
            FLIGHT SERVICE CAPTURE
          </div>
        </div>

        <div className="header-status">
          <span className="status-dot" />
          SECURE SYSTEM ACCESS
        </div>
      </header>

      <section className="login-layout">
        <div className="welcome-panel">
          <div className="eyebrow">
            <span className="red-line" />
            FLIGHT OPERATIONS PLATFORM
          </div>

          <h1>
            EVERY FLIGHT.
            <br />
            EVERY DETAIL.
            <br />
            <span>ONE STANDARD.</span>
          </h1>

          <div className="welcome-line" />

          <p className="welcome-description">
            A unified platform for flight service capture,
            operational coordination and departmental
            accountability.
          </p>

          <div className="feature-list">
            <div className="feature">
              <span className="feature-number">01</span>
              <div>
                <strong>OPERATIONAL EXCELLENCE</strong>
                <p>Accurate flight service records</p>
              </div>
            </div>

            <div className="feature">
              <span className="feature-number">02</span>
              <div>
                <strong>TEAM COORDINATION</strong>
                <p>Connected airport departments</p>
              </div>
            </div>

            <div className="feature">
              <span className="feature-number">03</span>
              <div>
                <strong>ACCOUNTABILITY</strong>
                <p>Reliable operational information</p>
              </div>
            </div>
          </div>
        </div>

        <div className="login-card">
          <div className="card-top-line" />

          <div className="card-heading">
            <div className="card-label">
              AUTHORIZED PERSONNEL
            </div>

            <h2>Welcome Back</h2>

            <p>
              Sign in to access TRANSOM Flight Service Capture.
            </p>
          </div>

          <form onSubmit={handleLogin}>
            <label htmlFor="email">EMAIL ADDRESS</label>

            <div className="input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>

              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="password-heading">
              <label htmlFor="password">PASSWORD</label>
            </div>

            <div className="input-wrap">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="4" y="10" width="16" height="11" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>

              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>

            {errorMessage && (
              <div className="error-message" role="alert">
                {errorMessage}
              </div>
            )}

            <div className="forgot-row">
              <button
                type="button"
                onClick={() =>
                  setErrorMessage(
                    "Please contact Management to reset your password."
                  )
                }
              >
                Forgot password?
              </button>
            </div>

            <button
              className="login-button"
              type="submit"
              disabled={loading}
            >
              <span>
                {loading ? "AUTHENTICATING..." : "SIGN IN"}
              </span>
              {!loading && <span className="button-arrow">→</span>}
            </button>
          </form>

          <div className="security-note">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3 20 6v5c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6z" />
              <path d="m9 12 2 2 4-4" />
            </svg>

            <span>
              SECURE ACCESS · AUTHORIZED PERSONNEL ONLY
            </span>
          </div>
        </div>
      </section>

      <footer className="page-footer">
        <span>TRANSOM FLIGHT SERVICE CAPTURE</span>
        <span>PRECISION · SAFETY · EXCELLENCE</span>
      </footer>

      <style jsx>{`
        .login-page {
          --navy: #071d35;
          --navy-light: #102f50;
          --red: #e32636;
          position: relative;
          isolation: isolate;
          min-height: 100vh;
          min-height: 100svh;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          padding: 25px 5%;
          box-sizing: border-box;
          color: white;
          font-family: Arial, Helvetica, sans-serif;
          background-color: var(--navy);
          background-image: url("/transom-airport.jpg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
        }

        .background-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            linear-gradient(
              90deg,
              rgba(4, 18, 38, 0.94),
              rgba(5, 25, 49, 0.78)
            ),
            linear-gradient(
              0deg,
              rgba(3, 15, 32, 0.72),
              transparent
            );
        }

        .top-bar {
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding-bottom: 18px;
          border-bottom: 4px solid var(--red);
        }

        .brand-name {
          font-size: clamp(25px, 3vw, 36px);
          font-weight: 900;
          letter-spacing: 3px;
          line-height: 1;
        }

        .brand-name span {
          color: var(--red);
        }

        .brand-subtitle {
          margin-top: 7px;
          font-size: 10px;
          letter-spacing: 3px;
          font-weight: 700;
        }

        .header-status {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 10px;
          letter-spacing: 1.5px;
          font-weight: 700;
          color: #e5edf6;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #38c77a;
          box-shadow: 0 0 10px #38c77a80;
        }

        .login-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(340px, 440px);
          align-items: center;
          gap: clamp(35px, 7vw, 100px);
          width: 100%;
          max-width: 1250px;
          margin: 45px auto;
        }

        .welcome-panel {
          max-width: 620px;
        }

        .eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          color: #e8edf5;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .red-line {
          width: 38px;
          height: 4px;
          background: var(--red);
        }

        .welcome-panel h1 {
          margin: 25px 0 0;
          font-size: clamp(38px, 5vw, 65px);
          line-height: 1.12;
          font-weight: 900;
          letter-spacing: -2px;
        }

        .welcome-panel h1 span {
          color: #ffffff;
        }

        .welcome-line {
          width: 85px;
          height: 5px;
          margin: 25px 0 20px;
          background: var(--red);
        }

        .welcome-description {
          max-width: 490px;
          color: #d5e0ed;
          font-size: 15px;
          line-height: 1.8;
        }

        .feature-list {
          display: grid;
          gap: 20px;
          margin-top: 35px;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 15px;
        }

        .feature-number {
          display: grid;
          place-items: center;
          width: 42px;
          height: 42px;
          flex-shrink: 0;
          border: 1px solid #ffffff75;
          border-left: 4px solid var(--red);
          font-size: 13px;
          font-weight: 800;
        }

        .feature strong {
          font-size: 11px;
          letter-spacing: 1.3px;
        }

        .feature p {
          margin: 5px 0 0;
          color: #c1cede;
          font-size: 12px;
        }

        .login-card {
          position: relative;
          width: 100%;
          box-sizing: border-box;
          padding: 40px 34px 28px;
          color: var(--navy);
          background: #ffffff;
          border-radius: 9px;
          overflow: hidden;
          box-shadow: 0 25px 80px #00000050;
        }

        .card-top-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 6px;
          background: var(--red);
        }

        .card-label {
          color: var(--red);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .card-heading h2 {
          margin: 12px 0 8px;
          font-size: 29px;
          font-weight: 900;
          letter-spacing: -1px;
        }

        .card-heading p {
          margin: 0 0 30px;
          color: #697586;
          font-size: 12px;
          line-height: 1.7;
        }

        form label {
          display: block;
          margin-bottom: 10px;
          color: #203650;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1.2px;
        }

        .input-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          height: 51px;
          padding: 0 13px;
          box-sizing: border-box;
          border: 1px solid #d9e0e8;
          border-radius: 5px;
          background: #f9fafc;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .input-wrap:focus-within {
          border-color: var(--red);
          box-shadow: 0 0 0 3px #e3263615;
        }

        .input-wrap svg {
          width: 19px;
          height: 19px;
          flex-shrink: 0;
          fill: none;
          stroke: #758398;
          stroke-width: 1.6;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .input-wrap input {
          width: 100%;
          min-width: 0;
          border: none;
          outline: none;
          background: transparent;
          color: #10213c;
          font-size: 13px;
        }

        .input-wrap input::placeholder {
          color: #9aa5b3;
        }

        .password-heading {
          margin-top: 22px;
        }

        .show-password {
          padding: 6px 0 6px 6px;
          border: none;
          background: transparent;
          color: #c51f31;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1px;
          cursor: pointer;
        }

        .forgot-row {
          display: flex;
          justify-content: flex-end;
          margin: 14px 0 22px;
        }

        .forgot-row button {
          padding: 0;
          border: none;
          background: transparent;
          color: #c51f31;
          font-size: 11px;
          font-weight: 700;
          cursor: pointer;
        }

        .error-message {
          margin-top: 14px;
          padding: 11px 12px;
          border-left: 4px solid var(--red);
          border-radius: 4px;
          background: #fff0f1;
          color: #a71929;
          font-size: 12px;
          line-height: 1.5;
          overflow-wrap: anywhere;
        }

        .login-button {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 53px;
          padding: 0 19px;
          border: none;
          border-radius: 5px;
          background: var(--navy);
          color: #ffffff;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
        }

        .login-button:hover:not(:disabled) {
          background: #123b63;
          transform: translateY(-1px);
        }

        .login-button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .button-arrow {
          color: #ffffff;
          font-size: 23px;
          font-weight: 400;
        }

        .security-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          margin-top: 25px;
          padding-top: 19px;
          border-top: 1px solid #e8edf2;
          color: #758195;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.8px;
          text-align: center;
        }

        .security-note svg {
          width: 17px;
          height: 17px;
          flex-shrink: 0;
          fill: none;
          stroke: var(--red);
          stroke-width: 1.6;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .page-footer {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
          padding-top: 16px;
          border-top: 1px solid #ffffff45;
          color: #dce5ef;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.3px;
        }

        @media (max-width: 850px) {
          .login-page {
            padding: 22px 4%;
          }

          .login-layout {
            grid-template-columns: minmax(0, 1fr) minmax(300px, 390px);
            gap: 25px;
          }

          .welcome-panel h1 {
            font-size: clamp(34px, 5vw, 48px);
          }

          .login-card {
            padding: 35px 25px 25px;
          }
        }

        @media (max-width: 650px) {
          .login-page {
            padding: 18px;
            background-position: 55% center;
          }

          .header-status {
            font-size: 8px;
            letter-spacing: 0.5px;
          }

          .brand-name {
            font-size: 25px;
          }

          .brand-subtitle {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .login-layout {
            grid-template-columns: minmax(0, 1fr);
            gap: 28px;
            max-width: 440px;
            margin: 38px auto;
          }

          .welcome-panel h1 {
            font-size: clamp(35px, 9vw, 49px);
          }

          .welcome-description {
            font-size: 13px;
          }

          .feature-list {
            display: none;
          }

          .login-card {
            padding: 35px 23px 23px;
          }

          .page-footer {
            flex-direction: column;
            gap: 8px;
            font-size: 8px;
            line-height: 1.5;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .input-wrap,
          .login-button {
            transition: none;
          }
        }
      `}</style>
    </main>
  );
}
