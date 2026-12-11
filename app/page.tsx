
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function HomePage() {
  const router = useRouter();

  const [showLogin, setShowLogin] = useState(false);
  const [isTakingOff, setIsTakingOff] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGetStarted = () => {
    if (isTakingOff || showLogin) return;

    setIsTakingOff(true);

    window.setTimeout(() => {
      setShowLogin(true);
      setIsTakingOff(false);
    }, 2200);
  };

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        setError(loginError.message);
        setLoading(false);
        return;
      }

      router.push("/departments");
    } catch {
      setError("Login failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <main className="transom-page">
      <div className="background-overlay" />

      <header className="brand">
        <div className="brand-mark">T</div>
        <div className="brand-name">TRANSOM</div>
        <div className="brand-subtitle">FLIGHT OPERATIONS</div>
      </header>

      {!showLogin && (
        <section className="welcome-section">
          <p className="welcome-small">WELCOME TO</p>

          <h1>TRANSOM</h1>

          <h2>FLIGHT SERVICE CAPTURE</h2>

          <p className="welcome-description">
            Excellence in Flight Service Operations
          </p>

          <button
            className="get-started-button"
            onClick={handleGetStarted}
            disabled={isTakingOff}
          >
            {isTakingOff ? "PREPARING FOR TAKEOFF..." : "GET STARTED"}
            {!isTakingOff && <span className="button-arrow">→</span>}
          </button>

          <p className="welcome-footer">
            PROFESSIONALISM · SAFETY · EXCELLENCE
          </p>
        </section>
      )}

      {isTakingOff && (
        <div className="takeoff-scene">
          <div className="runway-line" />
          <div className="plane-trail" />
          <svg
            className="aircraft"
            viewBox="0 0 160 100"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Aircraft taking off"
          >
            <path
              d="M80 4 L91 42 L151 67 L151 77 L92 62 L88 91 L108 99 L108 103 L80 94 L52 103 L52 99 L72 91 L68 62 L9 77 L9 67 L69 42 Z"
              fill="white"
            />
          </svg>
        </div>
      )}

      {showLogin && (
        <section className="login-section">
          <div className="login-card">
            <div className="login-logo">T</div>

            <p className="login-welcome">WELCOME BACK</p>
            <h2>TRANSOM LOGIN</h2>
            <p className="login-description">
              Sign in to access Flight Service Capture
            </p>

            <form onSubmit={handleLogin}>
              <label htmlFor="email">EMAIL ADDRESS</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="username"
              />

              <label htmlFor="password">PASSWORD</label>

              <div className="password-wrapper">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="show-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>

              {error && <p className="error-message">{error}</p>}

              <button
                type="submit"
                className="login-button"
                disabled={loading}
              >
                {loading ? "SIGNING IN..." : "SIGN IN"}
              </button>
            </form>

            <button
              type="button"
              className="back-button"
              onClick={() => {
                setShowLogin(false);
                setError("");
              }}
            >
              ← BACK TO HOME
            </button>
          </div>
        </section>
      )}

      <footer className="page-footer">
        © {new Date().getFullYear()} TRANSOM FLIGHT SERVICE CAPTURE
      </footer>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .transom-page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          background-image: url("/transom-airport.jpg");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          font-family: Arial, Helvetica, sans-serif;
        }

        .background-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            115deg,
            rgba(3, 18, 36, 0.88),
            rgba(4, 30, 55, 0.63),
            rgba(3, 14, 28, 0.78)
          );
          z-index: 0;
        }

        .brand {
          position: absolute;
          top: 28px;
          left: 40px;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .brand-mark,
        .login-logo {
          width: 42px;
          height: 42px;
          border: 2px solid #d4af37;
          color: #d4af37;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 25px;
          font-weight: 800;
          border-radius: 9px;
          margin-bottom: 8px;
        }

        .brand-name {
          font-size: 19px;
          font-weight: 800;
          letter-spacing: 4px;
        }

        .brand-subtitle {
          font-size: 9px;
          letter-spacing: 2.5px;
          color: #d4af37;
          margin-top: 4px;
        }

        .welcome-section {
          z-index: 2;
          position: relative;
          text-align: center;
          width: min(92%, 760px);
          padding: 30px 15px;
          animation: fadeIn 1s ease both;
        }

        .welcome-small {
          color: #d4af37;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 5px;
          margin-bottom: 12px;
        }

        .welcome-section h1 {
          font-size: clamp(42px, 6vw, 68px);
          letter-spacing: 8px;
          margin: 0;
          font-weight: 900;
          text-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        }

        .welcome-section h2 {
          font-size: clamp(17px, 2.4vw, 25px);
          font-weight: 500;
          letter-spacing: 3px;
          margin: 12px 0;
          color: #ffffff;
        }

        .welcome-description {
          font-size: 14px;
          color: #e3eaf1;
          letter-spacing: 1px;
          margin: 18px 0 35px;
        }

        .get-started-button,
        .login-button {
          border: none;
          background: #d4af37;
          color: #071d35;
          padding: 16px 35px;
          min-width: 205px;
          border-radius: 5px;
          font-weight: 900;
          letter-spacing: 2px;
          font-size: 13px;
          cursor: pointer;
          transition: 0.25s ease;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
        }

        .get-started-button:hover,
        .login-button:hover {
          background: #f0cf62;
          transform: translateY(-3px);
        }

        .get-started-button:disabled,
        .login-button:disabled {
          opacity: 0.7;
          cursor: wait;
          transform: none;
        }

        .button-arrow {
          margin-left: 15px;
          font-size: 18px;
        }

        .welcome-footer {
          font-size: 9px;
          letter-spacing: 3px;
          color: #d4af37;
          margin-top: 55px;
        }

        .takeoff-scene {
          position: absolute;
          inset: 0;
          z-index: 5;
          overflow: hidden;
          pointer-events: none;
          background: rgba(3, 15, 30, 0.18);
        }

        .aircraft {
          position: absolute;
          width: 125px;
          height: 100px;
          left: 50%;
          bottom: 22%;
          transform: translateX(-50%);
          filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.5));
          animation: aircraftTakeoff 2.2s ease-in forwards;
        }

        .plane-trail {
          position: absolute;
          width: 170px;
          height: 3px;
          left: calc(50% - 190px);
          bottom: calc(22% + 43px);
          background: linear-gradient(90deg, transparent, white);
          opacity: 0;
          animation: trailTakeoff 2.2s ease-in forwards;
        }

        .runway-line {
          position: absolute;
          width: 50%;
          height: 2px;
          left: 25%;
          bottom: 15%;
          background: rgba(255, 255, 255, 0.65);
          box-shadow: 0 0 20px white;
          animation: runwayFade 2.2s ease-in forwards;
        }

        @keyframes aircraftTakeoff {
          0% {
            transform: translate(-50%, 0) rotate(0deg) scale(0.8);
            opacity: 0;
          }
          15% {
            opacity: 1;
          }
          100% {
            transform: translate(180%, -105vh) rotate(-18deg) scale(0.35);
            opacity: 0;
          }
        }

        @keyframes trailTakeoff {
          0% {
            opacity: 0;
            transform: translateX(-30px);
          }
          30% {
            opacity: 0.8;
          }
          100% {
            opacity: 0;
            transform: translate(230px, -100px);
          }
        }

        @keyframes runwayFade {
          0%, 60% {
            opacity: 0.8;
          }
          100% {
            opacity: 0;
            transform: scaleX(1.5);
          }
        }

        .login-section {
          position: relative;
          z-index: 3;
          width: 100%;
          display: flex;
          justify-content: center;
          padding: 100px 20px 60px;
          animation: fadeIn 0.8s ease both;
        }

        .login-card {
          width: min(100%, 420px);
          background: rgba(255, 255, 255, 0.96);
          color: #071d35;
          border-radius: 14px;
          padding: 34px;
          box-shadow: 0 20px 65px rgba(0, 0, 0, 0.35);
        }

        .login-logo {
          margin: 0 auto 18px;
          background: #071d35;
        }

        .login-welcome {
          text-align: center;
          color: #b28b1c;
          font-size: 10px;
          letter-spacing: 3px;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .login-card h2 {
          text-align: center;
          font-size: 23px;
          letter-spacing: 2px;
          margin: 0 0 9px;
        }

        .login-description {
          text-align: center;
          color: #667085;
          font-size: 13px;
          margin-bottom: 27px;
        }

        .login-card form label {
          display: block;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin: 18px 0 8px;
          color: #263b52;
        }

        .login-card input {
          width: 100%;
          height: 47px;
          padding: 0 13px;
          border: 1px solid #d5dce5;
          border-radius: 5px;
          outline: none;
          background: white;
          color: #071d35;
          font-size: 14px;
        }

        .login-card input:focus {
          border-color: #d4af37;
          box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.13);
        }

        .password-wrapper {
          position: relative;
        }

        .password-wrapper input {
          padding-right: 65px;
        }

        .show-password {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #53657a;
          font-size: 10px;
          font-weight: 800;
          cursor: pointer;
        }

        .login-button {
          width: 100%;
          margin-top: 25px;
          padding: 15px;
        }

        .error-message {
          color: #c62828;
          font-size: 12px;
          margin-top: 12px;
          overflow-wrap: anywhere;
        }

        .back-button {
          display: block;
          margin: 20px auto 0;
          border: none;
          background: transparent;
          color: #53657a;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          cursor: pointer;
        }

        .page-footer {
          position: absolute;
          bottom: 17px;
          left: 0;
          width: 100%;
          z-index: 2;
          text-align: center;
          color: rgba(255, 255, 255, 0.7);
          font-size: 9px;
          letter-spacing: 1.5px;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (max-width: 600px) {
          .brand {
            top: 18px;
            left: 18px;
          }

          .welcome-section h1 {
            letter-spacing: 5px;
          }

          .welcome-section h2 {
            letter-spacing: 1.5px;
          }

          .welcome-footer {
            letter-spacing: 1.5px;
            margin-top: 38px;
          }

          .login-card {
            padding: 27px 22px;
          }

          .aircraft {
            width: 95px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .aircraft,
          .plane-trail,
          .runway-line {
            animation-duration: 0.01ms;
          }
        }
      `}</style>
    </main>
  );
}
