
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function LoginPage() {
  const router = useRouter();

  const [showLogin, setShowLogin] = useState(false);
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
    <main className="transom-page">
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

        <div className="top-right">
          <span className="status-dot" />
          FLIGHT OPERATIONS
        </div>
      </header>

      {!showLogin ? (
        <section className="landing">
          <div className="landing-content">
            <div className="welcome-tag">
              <span />
              WELCOME TO TRANSOM
            </div>

            <h1>
              FLIGHT SERVICE
              <br />
              <span>CAPTURE</span>
            </h1>

            <div className="red-line" />

            <p>
              One platform. Connected departments.
              <br />
              Excellence in every flight operation.
            </p>

            <button
              className="get-started-button"
              onClick={() => {
                setErrorMessage("");
                setShowLogin(true);
              }}
            >
              GET STARTED
              <span>→</span>
            </button>

            <div className="landing-caption">
              PRECISION · SAFETY · EXCELLENCE
            </div>
          </div>
        </section>
      ) : (
        <section className="login-section">
          <div className="login-card">
            <button
              type="button"
              className="back-button"
              onClick={() => {
                setShowLogin(false);
                setErrorMessage("");
              }}
            >
              ← BACK
            </button>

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
                {loading ? "AUTHENTICATING..." : "SIGN IN"}
                {!loading && <span>→</span>}
              </button>
            </form>

            <div className="security-note">
              <span>◆</span>
              SECURE ACCESS · AUTHORIZED PERSONNEL ONLY
            </div>
          </div>
        </section>
      )}

      <footer className="page-footer">
        <span>TRANSOM FLIGHT SERVICE CAPTURE</span>
        <span>AUTHORIZED PERSONNEL ONLY</span>
      </footer>

      <style jsx>{`
        .transom-page {
          --navy: #071d35;
          --red: #e32636;
          min-height: 100vh;
          min-height: 100svh;
          position: relative;
          isolation: isolate;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          padding: 24px 4%;
          box-sizing: border-box;
          color: white;
          font-family: Arial, Helvetica, sans-serif;
          background-color: var(--navy);
          background-image: url("/transom-airport.jpg");
          background-position: center;
          background-size: cover;
          background-repeat: no-repeat;
        }

        .background-overlay {
          position: absolute;
          inset: 0;
          z-index: -1;
          background:
            linear-gradient(
              90deg,
              rgba(4, 17, 37, 0.82),
              rgba(5, 25, 49, 0.58)
            ),
            linear-gradient(
              0deg,
              rgba(3, 14, 30, 0.72),
              rgba(3, 14, 30, 0.12)
            );
        }

        .top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
          padding-bottom: 17px;
          border-bottom: 5px solid var(--red);
        }

        .brand-name {
          font-size: clamp(27px, 3vw, 39px);
          font-weight: 900;
          letter-spacing: 3px;
          line-height: 1;
        }

        .brand-name span {
          color: var(--red);
        }

        .brand-subtitle {
          margin-top: 6px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 3px;
        }

        .top-right {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #42d58a;
          box-shadow: 0 0 10px #42d58a;
        }

        .landing {
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 1;
          width: 100%;
          padding: 50px 15px;
          box-sizing: border-box;
        }

        .landing-content {
          width: 100%;
          max-width: 1050px;
          text-align: center;
          animation: appear 0.7s ease;
        }

        .welcome-tag {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 3px;
          color: #e5edf6;
        }

        .welcome-tag span {
          width: 35px;
          height: 4px;
          background: var(--red);
        }

        .landing h1 {
          margin: 25px 0 0;
          font-size: clamp(43px, 7vw, 86px);
          line-height: 1.08;
          font-weight: 900;
          letter-spacing: -2px;
          text-shadow: 0 5px 25px #0008;
        }

        .landing h1 span {
          color: white;
        }

        .red-line {
          width: 95px;
          height: 5px;
          margin: 25px auto;
          background: var(--red);
        }

        .landing-content > p {
          color: #e0e8f2;
          font-size: clamp(14px, 2vw, 18px);
          line-height: 1.8;
          margin: 0 0 35px;
        }

        .get-started-button {
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 45px;
          min-width: 230px;
          min-height: 60px;
          padding: 0 23px;
          border: 2px solid white;
          border-radius: 5px;
          background: var(--red);
          color: white;
          font-size: 13px;
          font-weight: 900;
          letter-spacing: 2px;
          cursor: pointer;
          box-shadow: 0 12px 35px #0005;
          transition: 0.25s ease;
        }

        .get-started-button:hover {
          background: #bd1729;
          transform: translateY(-3px);
          box-shadow: 0 16px 38px #0007;
        }

        .get-started-button span {
          font-size: 24px;
          font-weight: 400;
        }

        .landing-caption {
          margin-top: 30px;
          color: #d4dfeb;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .login-section {
          display: flex;
          flex: 1;
          align-items: center;
          justify-content: center;
          padding: 35px 15px;
        }

        .login-card {
          width: 100%;
          max-width: 440px;
          padding: 30px 34px;
          box-sizing: border-box;
          color: var(--navy);
          background: white;
          border-radius: 8px;
          border-top: 6px solid var(--red);
          box-shadow: 0 25px 80px #0008;
          animation: appear 0.35s ease;
        }

        .back-button {
          padding: 5px 0;
          border: none;
          background: transparent;
          color: #53647a;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 1px;
          cursor: pointer;
        }

        .card-heading {
          margin-top: 25px;
        }

        .card-label {
          color: var(--red);
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .card-heading h2 {
          margin: 10px 0 8px;
          font-size: 29px;
          font-weight: 900;
        }

        .card-heading p {
          margin: 0 0 28px;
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
          padding: 6px;
          border: none;
          background: transparent;
          color: #c51f31;
          font-size: 10px;
          font-weight: 900;
          cursor: pointer;
        }

        .error-message {
          margin-top: 14px;
          padding: 11px;
          border-left: 4px solid var(--red);
          background: #fff0f1;
          color: #a71929;
          font-size: 12px;
          overflow-wrap: anywhere;
        }

        .forgot-row {
          display: flex;
          justify-content: flex-end;
          margin: 15px 0 22px;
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
          color: white;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
          cursor: pointer;
        }

        .login-button:hover:not(:disabled) {
          background: #123b63;
        }

        .login-button:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .login-button span {
          font-size: 23px;
        }

        .security-note {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          margin-top: 25px;
          padding-top: 19px;
          border-top: 1px solid #e8edf2;
          color: #758195;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.7px;
          text-align: center;
        }

        .security-note span {
          color: var(--red);
        }

        .page-footer {
          display: flex;
          justify-content: space-between;
          gap: 15px;
          width: 100%;
          max-width: 1500px;
          margin: 0 auto;
          padding-top: 15px;
          border-top: 1px solid #ffffff45;
          color: #dce5ef;
          font-size: 9px;
          font-weight: 700;
          letter-spacing: 1.2px;
        }

        @keyframes appear {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 650px) {
          .transom-page {
            padding: 18px;
            background-position: 55% center;
          }

          .brand-name {
            font-size: 27px;
          }

          .brand-subtitle {
            font-size: 8px;
            letter-spacing: 2px;
          }

          .top-right {
            font-size: 8px;
            letter-spacing: 0.5px;
          }

          .landing h1 {
            font-size: clamp(39px, 10vw, 55px);
          }

          .welcome-tag {
            font-size: 9px;
            letter-spacing: 1.5px;
          }

          .get-started-button {
            min-width: 210px;
            min-height: 55px;
          }

          .login-card {
            padding: 27px 22px;
          }

          .page-footer {
            flex-direction: column;
            gap: 8px;
            font-size: 8px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}
