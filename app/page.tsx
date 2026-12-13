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

  function handleGetStarted() {
    if (isTakingOff || showLogin) return;

    setIsTakingOff(true);

    window.setTimeout(() => {
      setShowLogin(true);
      setIsTakingOff(false);
    }, 2600);
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    router.push("/departments");
  }

  return (
    <main className="page">
      <div className="background" />
      <div className="overlay" />

      <header className="header">
        <div className="logo-mark">T</div>
        <div>
          <div className="logo-name">TRANSOM</div>
          <div className="logo-caption">FLIGHT OPERATIONS</div>
        </div>
      </header>

      {!showLogin && (
        <section className={`hero ${isTakingOff ? "hero-moving" : ""}`}>
          <div className="hero-content">
            <div className="eyebrow">
              PROFESSIONAL FLIGHT OPERATIONS
            </div>

            <h1>
              FLIGHT SERVICE
              <span>CAPTURE</span>
            </h1>

            <div className="red-line" />

            <p>
              Excellence in Flight Service Operations.
              <br />
              Connecting teams. Capturing performance.
            </p>

            <button
              className="start-button"
              onClick={handleGetStarted}
              disabled={isTakingOff}
            >
              {isTakingOff ? "AIRCRAFT DEPARTING..." : "GET STARTED"}
              <span>→</span>
            </button>

            <div className="hero-note">
              SAFETY <i /> SERVICE <i /> EXCELLENCE
            </div>
          </div>
        </section>
      )}

      {isTakingOff && (
        <div className="takeoff-layer">
          <div className="runway" />
          <div className="runway-lights" />

          <div className="aircraft-trail" />

          <svg
            className="aircraft"
            viewBox="0 0 220 120"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Aircraft taking off"
          >
            <path
              d="M15 62 L80 53 L105 12 Q110 4 116 12 L133 52 L203 65 Q215 68 207 76 L135 73 L119 102 Q115 110 108 103 L95 75 L17 76 Q4 76 15 62Z"
              fill="#ffffff"
            />
            <path
              d="M108 17 L116 53 L132 60 L119 61Z"
              fill="#E3262E"
            />
            <path
              d="M95 75 L108 103 L115 103 L112 74Z"
              fill="#E3262E"
            />
            <circle cx="56" cy="65" r="3" fill="#E3262E" />
          </svg>

          <div className="takeoff-text">TRANSOM • READY FOR DEPARTURE</div>
        </div>
      )}

      {showLogin && (
        <section className="login-area">
          <div className="login-card">
            <div className="login-logo">T</div>

            <div className="login-label">SECURE ACCESS</div>
            <h2>WELCOME BACK</h2>
            <p className="login-intro">
              Sign in to your Flight Service Capture account.
            </p>

            <form onSubmit={handleLogin}>
              <label htmlFor="email">EMAIL ADDRESS</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="username"
                required
              />

              <label htmlFor="password">PASSWORD</label>
              <div className="password-box">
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
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>

              {error && <div className="error">{error}</div>}

              <button
                type="submit"
                className="login-button"
                disabled={loading}
              >
                {loading ? "SIGNING IN..." : "SIGN IN"}
                {!loading && <span>→</span>}
              </button>
            </form>

            <button
              className="back-button"
              onClick={() => {
                setShowLogin(false);
                setError("");
              }}
              type="button"
            >
              ← BACK TO HOME
            </button>
          </div>
        </section>
      )}

      <footer className="footer">
        <span>TRANSOM</span> FLIGHT SERVICE CAPTURE
        <span className="footer-dot">●</span>
        © {new Date().getFullYear()}
      </footer>

      <style jsx global>{`
        html,
        body {
          margin: 0 !important;
          padding: 0 !important;
          width: 100%;
          min-height: 100%;
          background: #071d35;
        }

        body {
          overflow-x: hidden;
        }

        * {
          box-sizing: border-box;
        }

        .page {
          min-height: 100vh;
          min-height: 100svh;
          width: 100%;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          background: #071d35;
          color: white;
          font-family: Arial, Helvetica, sans-serif;
        }

        .background {
          position: absolute;
          inset: 0;
          background-image: url("/transom-airport.jpg");
          background-size: cover;
          background-position: center;
          transform: scale(1.02);
        }

        .overlay {
          position: absolute;
          inset: 0;
          background:
            linear-gradient(
              90deg,
              rgba(4, 19, 38, 0.96) 0%,
              rgba(5, 25, 48, 0.85) 42%,
              rgba(5, 25, 48, 0.40) 100%
            );
        }

        .header {
          position: absolute;
          z-index: 3;
          top: 30px;
          left: 5%;
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .logo-mark,
        .login-logo {
          width: 43px;
          height: 43px;
          border: 2px solid #e3262e;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 27px;
          font-weight: 900;
          border-radius: 8px;
        }

        .logo-name {
          font-size: 19px;
          font-weight: 900;
          letter-spacing: 4px;
        }

        .logo-caption {
          font-size: 9px;
          letter-spacing: 2.5px;
          color: #e3262e;
          margin-top: 4px;
          font-weight: 700;
        }

        .hero {
          position: relative;
          z-index: 2;
          width: 100%;
          padding: 110px 7% 80px;
          display: flex;
          align-items: center;
          min-height: 100vh;
          min-height: 100svh;
        }

        .hero-content {
          width: min(490px, 100%);
          text-align: left;
          animation: reveal 0.9s ease both;
        }

        .eyebrow {
          color: #e3262e;
          font-size: 11px;
          letter-spacing: 3px;
          font-weight: 800;
          margin-bottom: 23px;
        }

        .hero h1 {
          font-size: clamp(30px, 4vw, 49px);
          line-height: 1.18;
          font-weight: 900;
          letter-spacing: 1.5px;
          margin: 0;
          max-width: 480px;
        }

        .hero h1 span {
          display: block;
          color: #e3262e;
        }

        .red-line {
          width: 75px;
          height: 4px;
          background: #e3262e;
          margin: 22px 0;
          border-radius: 5px;
        }

        .hero-content p {
          color: #d9e2ec;
          font-size: 14px;
          line-height: 1.9;
          margin: 0 0 30px;
        }

        .start-button {
          height: 53px;
          min-width: 205px;
          padding: 0 23px;
          display: inline-flex;
          align-items: center;
          justify-content: space-between;
          gap: 25px;
          border: 1px solid #e3262e;
          border-radius: 4px;
          background: #e3262e;
          color: white;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
          cursor: pointer;
          transition: 0.25s ease;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
        }

        .start-button:hover {
          background: #071d35;
          transform: translateY(-3px);
          border-color: white;
        }

        .start-button:disabled {
          opacity: 0.75;
          cursor: wait;
        }

        .start-button span {
          font-size: 21px;
        }

        .hero-note {
          margin-top: 42px;
          font-size: 9px;
          letter-spacing: 2px;
          color: #c4d0dc;
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .hero-note i {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: #e3262e;
        }

        .takeoff-layer {
          position: absolute;
          inset: 0;
          z-index: 5;
          overflow: hidden;
          pointer-events: none;
          background: rgba(3, 16, 32, 0.15);
        }

        .runway {
          position: absolute;
          width: 75%;
          height: 3px;
          bottom: 16%;
          left: 25%;
          background: linear-gradient(
            90deg,
            transparent,
            white,
            rgba(255, 255, 255, 0.2)
          );
          transform: perspective(200px) rotateX(20deg);
          animation: runwayMove 2.6s ease-in forwards;
        }

        .runway-lights {
          position: absolute;
          width: 65%;
          height: 4px;
          bottom: 14%;
          right: 0;
          background: repeating-linear-gradient(
            90deg,
            #ffffff 0 4px,
            transparent 4px 35px
          );
          opacity: 0.7;
          animation: lightsMove 2.6s ease-in forwards;
        }

        .aircraft {
          position: absolute;
          width: clamp(115px, 16vw, 190px);
          height: auto;
          right: 3%;
          bottom: 17%;
          filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.35));
          animation: aircraftTakeoff 2.6s cubic-bezier(.45, 0, .75, .5) forwards;
        }

        .aircraft-trail {
          position: absolute;
          right: 5%;
          bottom: calc(17% + 35px);
          width: 130px;
          height: 3px;
          background: linear-gradient(90deg, transparent, #e3262e);
          opacity: 0;
          animation: trailMove 2.6s ease-in forwards;
        }

        .takeoff-text {
          position: absolute;
          bottom: 8%;
          width: 100%;
          text-align: center;
          color: white;
          font-size: 10px;
          letter-spacing: 3px;
          font-weight: 700;
          animation: fadeOut 2.6s ease-in forwards;
        }

        @keyframes aircraftTakeoff {
          0% {
            right: 3%;
            bottom: 17%;
            transform: translate(0, 0) rotate(0deg) scale(0.85);
            opacity: 0;
          }
          12% {
            opacity: 1;
          }
          42% {
            right: 37%;
            bottom: 17%;
            transform: translate(0, 0) rotate(0deg) scale(1);
          }
          68% {
            right: 63%;
            bottom: 30%;
            transform: translate(0, 0) rotate(-13deg) scale(0.85);
          }
          100% {
            right: 105%;
            bottom: 105%;
            transform: translate(0, 0) rotate(-22deg) scale(0.35);
            opacity: 0;
          }
        }

        @keyframes trailMove {
          0%, 15% {
            opacity: 0;
          }
          40% {
            opacity: 0.8;
            transform: translateX(-80px);
          }
          100% {
            opacity: 0;
            transform: translate(-350px, -180px);
          }
        }

        @keyframes runwayMove {
          0% {
            opacity: 0.9;
            transform: scaleX(0.7);
          }
          100% {
            opacity: 0;
            transform: scaleX(1.8);
          }
        }

        @keyframes lightsMove {
          0% {
            opacity: 0.8;
            transform: translateX(0);
          }
          100% {
            opacity: 0;
            transform: translateX(-250px);
          }
        }

        @keyframes fadeOut {
          0%, 60% { opacity: 1; }
          100% { opacity: 0; }
        }

        .login-area {
          position: relative;
          z-index: 3;
          width: 100%;
          min-height: 100vh;
          min-height: 100svh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 105px 20px 65px;
          animation: reveal 0.7s ease both;
        }

        .login-card {
          width: min(420px, 100%);
          padding: 35px;
          background: rgba(255, 255, 255, 0.97);
          color: #071d35;
          border-radius: 12px;
          box-shadow: 0 25px 75px rgba(0, 0, 0, 0.4);
          border-top: 5px solid #e3262e;
        }

        .login-logo {
          background: #071d35;
          margin: 0 auto 20px;
        }

        .login-label {
          text-align: center;
          color: #e3262e;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 3px;
        }

        .login-card h2 {
          text-align: center;
          font-size: 25px;
          letter-spacing: 2px;
          margin: 10px 0;
        }

        .login-intro {
          text-align: center;
          color: #64748b;
          font-size: 13px;
          margin-bottom: 28px;
        }

        .login-card label {
          display: block;
          margin: 17px 0 8px;
          font-size: 10px;
          letter-spacing: 1.5px;
          font-weight: 900;
        }

        .login-card input {
          width: 100%;
          height: 48px;
          border: 1px solid #d4dce5;
          background: white;
          border-radius: 5px;
          padding: 0 13px;
          color: #071d35;
          font-size: 14px;
          outline: none;
        }

        .login-card input:focus {
          border-color: #e3262e;
          box-shadow: 0 0 0 3px rgba(227, 38, 46, 0.1);
        }

        .password-box {
          position: relative;
        }

        .password-box input {
          padding-right: 65px;
        }

        .password-toggle {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #071d35;
          font-size: 10px;
          font-weight: 900;
          cursor: pointer;
        }

        .login-button {
          width: 100%;
          height: 50px;
          margin-top: 25px;
          background: #e3262e;
          color: white;
          border: none;
          border-radius: 4px;
          font-weight: 900;
          font-size: 12px;
          letter-spacing: 2px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }

        .login-button:hover {
          background: #071d35;
        }

        .login-button:disabled {
          opacity: 0.7;
          cursor: wait;
        }

        .error {
          color: #c62828;
          font-size: 12px;
          margin-top: 12px;
          overflow-wrap: anywhere;
        }

        .back-button {
          display: block;
          margin: 20px auto 0;
          background: transparent;
          border: none;
          color: #526477;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          cursor: pointer;
        }

        .footer {
          position: absolute;
          z-index: 3;
          bottom: 17px;
          left: 0;
          width: 100%;
          text-align: center;
          color: #cbd5e1;
          font-size: 9px;
          letter-spacing: 1.5px;
        }

        .footer span:first-child {
          color: white;
          font-weight: 900;
        }

        .footer-dot {
          color: #e3262e;
          margin: 0 10px;
          font-size: 7px;
        }

        @keyframes reveal {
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
          .header {
            top: 20px;
            left: 22px;
          }

          .hero {
            padding: 110px 25px 80px;
          }

          .hero-content {
            width: 100%;
          }

          .hero h1 {
            font-size: clamp(30px, 9vw, 42px);
          }

          .hero-content p {
            font-size: 13px;
          }

          .aircraft {
            width: 115px;
            bottom: 20%;
          }

          .login-card {
            padding: 28px 22px;
          }

          .overlay {
            background: linear-gradient(
              90deg,
              rgba(4, 19, 38, 0.94),
              rgba(4, 19, 38, 0.68)
            );
          }

          .footer {
            font-size: 8px;
            letter-spacing: 1px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .aircraft,
          .aircraft-trail,
          .runway,
          .runway-lights,
          .takeoff-text {
            animation-duration: 0.01ms;
          }
        }
      `}</style>
    </main>
  );
}
