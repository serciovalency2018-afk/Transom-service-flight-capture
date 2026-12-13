+411
-244
Lines changed: 411 additions & 244 deletions
Original file line number	Diff line number	Diff line change
@@ -16,106 +16,126 @@ export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGetStarted = () => {
  function handleGetStarted() {
    if (isTakingOff || showLogin) return;

    setIsTakingOff(true);

    window.setTimeout(() => {
      setShowLogin(true);
      setIsTakingOff(false);
    }, 2200);
  };
    }, 2600);
  }

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    setError("");
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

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
    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }
  };

  return (
    <main className="transom-page">
      <div className="background-overlay" />
    router.push("/departments");
  }

      <header className="brand">
        <div className="brand-mark">T</div>
        <div className="brand-name">TRANSOM</div>
        <div className="brand-subtitle">FLIGHT OPERATIONS</div>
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
        <section className="welcome-section">
          <p className="welcome-small">WELCOME TO</p>
          <h1>TRANSOM</h1>
          <h2>FLIGHT SERVICE CAPTURE</h2>
          <p className="welcome-description">
            Excellence in Flight Service Operations
          </p>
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
            className="get-started-button"
            onClick={handleGetStarted}
            disabled={isTakingOff}
          >
            {isTakingOff ? "PREPARING FOR TAKEOFF..." : "GET STARTED"}
            {!isTakingOff && <span className="button-arrow">→</span>}
          </button>
            <button
              className="start-button"
              onClick={handleGetStarted}
              disabled={isTakingOff}
            >
              {isTakingOff ? "AIRCRAFT DEPARTING..." : "GET STARTED"}
              <span>→</span>
            </button>

          <p className="welcome-footer">
            PROFESSIONALISM · SAFETY · EXCELLENCE
          </p>
            <div className="hero-note">
              SAFETY <i /> SERVICE <i /> EXCELLENCE
            </div>
          </div>
        </section>
      )}

      {isTakingOff && (
        <div className="takeoff-scene">
          <div className="runway-line" />
          <div className="plane-trail" />
        <div className="takeoff-layer">
          <div className="runway" />
          <div className="runway-lights" />
          <div className="aircraft-trail" />
          <svg
            className="aircraft"
            viewBox="0 0 160 100"
            viewBox="0 0 220 120"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="Aircraft taking off"
          >
            <path
              d="M80 4 L91 42 L151 67 L151 77 L92 62 L88 91 L108 99 L108 103 L80 94 L52 103 L52 99 L72 91 L68 62 L9 77 L9 67 L69 42 Z"
              fill="white"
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
        <section className="login-section">
        <section className="login-area">
          <div className="login-card">
            <div className="login-logo">T</div>

            <p className="login-welcome">WELCOME BACK</p>
            <h2>TRANSOM LOGIN</h2>
            <p className="login-description">
              Sign in to access Flight Service Capture
            <div className="login-label">SECURE ACCESS</div>
            <h2>WELCOME BACK</h2>
            <p className="login-intro">
              Sign in to your Flight Service Capture account.
            </p>

            <form onSubmit={handleLogin}>
@@ -126,394 +146,511 @@ export default function HomePage() {
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="username"
                required
              />

              <label htmlFor="password">PASSWORD</label>
              <div className="password-wrapper">
              <div className="password-box">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="show-password"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>

              {error && <p className="error-message">{error}</p>}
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
              type="button"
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

      <footer className="page-footer">
        © {new Date().getFullYear()} TRANSOM FLIGHT SERVICE CAPTURE
      <footer className="footer">
        <span>TRANSOM</span> FLIGHT SERVICE CAPTURE
        <span className="footer-dot">●</span>
        © {new Date().getFullYear()}
      </footer>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }
        .transom-page {
        .page {
          min-height: 100vh;
          min-height: 100svh;
          width: 100%;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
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
          background-repeat: no-repeat;
          font-family: Arial, Helvetica, sans-serif;
          transform: scale(1.02);
        }
        .background-overlay {
        .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            115deg,
            rgba(3, 18, 36, 0.88),
            rgba(4, 30, 55, 0.63),
            rgba(3, 14, 28, 0.78)
          );
          z-index: 0;
          background:
            linear-gradient(
              90deg,
              rgba(4, 19, 38, 0.96) 0%,
              rgba(5, 25, 48, 0.85) 42%,
              rgba(5, 25, 48, 0.40) 100%
            );
        }
        .brand {
        .header {
          position: absolute;
          top: 28px;
          left: 40px;
          z-index: 2;
          z-index: 3;
          top: 30px;
          left: 5%;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          align-items: center;
          gap: 12px;
        }
        .brand-mark,
        .logo-mark,
        .login-logo {
          width: 42px;
          height: 42px;
          border: 2px solid #d4af37;
          color: #d4af37;
          width: 43px;
          height: 43px;
          border: 2px solid #e3262e;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 25px;
          font-weight: 800;
          border-radius: 9px;
          margin-bottom: 8px;
          color: white;
          font-size: 27px;
          font-weight: 900;
          border-radius: 8px;
        }
        .brand-name {
        .logo-name {
          font-size: 19px;
          font-weight: 800;
          font-weight: 900;
          letter-spacing: 4px;
        }
        .brand-subtitle {
        .logo-caption {
          font-size: 9px;
          letter-spacing: 2.5px;
          color: #d4af37;
          color: #e3262e;
          margin-top: 4px;
          font-weight: 700;
        }
        .welcome-section {
          z-index: 2;
        .hero {
          position: relative;
          text-align: center;
          width: min(92%, 760px);
          padding: 30px 15px;
          animation: fadeIn 1s ease both;
          z-index: 2;
          width: 100%;
          padding: 110px 7% 80px;
          display: flex;
          align-items: center;
          min-height: 100vh;
          min-height: 100svh;
        }
        .welcome-small {
          color: #d4af37;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 5px;
          margin-bottom: 12px;
        .hero-content {
          width: min(490px, 100%);
          text-align: left;
          animation: reveal 0.9s ease both;
        }
        .welcome-section h1 {
          font-size: clamp(42px, 6vw, 68px);
          letter-spacing: 8px;
          margin: 0;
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
          text-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
          letter-spacing: 1.5px;
          margin: 0;
          max-width: 480px;
        }
        .welcome-section h2 {
          font-size: clamp(17px, 2.4vw, 25px);
          font-weight: 500;
          letter-spacing: 3px;
          margin: 12px 0;
          color: #ffffff;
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
        .welcome-description {
        .hero-content p {
          color: #d9e2ec;
          font-size: 14px;
          color: #e3eaf1;
          letter-spacing: 1px;
          margin: 18px 0 35px;
          line-height: 1.9;
          margin: 0 0 30px;
        }
        .get-started-button,
        .login-button {
          border: none;
          background: #d4af37;
          color: #071d35;
          padding: 16px 35px;
        .start-button {
          height: 53px;
          min-width: 205px;
          border-radius: 5px;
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
          font-size: 13px;
          cursor: pointer;
          transition: 0.25s ease;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.25);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.25);
        }
        .get-started-button:hover,
        .login-button:hover {
          background: #f0cf62;
        .start-button:hover {
          background: #071d35;
          transform: translateY(-3px);
          border-color: white;
        }
        .get-started-button:disabled,
        .login-button:disabled {
          opacity: 0.7;
        .start-button:disabled {
          opacity: 0.75;
          cursor: wait;
          transform: none;
        }
        .button-arrow {
          margin-left: 15px;
          font-size: 18px;
        .start-button span {
          font-size: 21px;
        }
        .welcome-footer {
        .hero-note {
          margin-top: 42px;
          font-size: 9px;
          letter-spacing: 3px;
          color: #d4af37;
          margin-top: 55px;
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
        .takeoff-scene {
        .takeoff-layer {
          position: absolute;
          inset: 0;
          z-index: 5;
          overflow: hidden;
          pointer-events: none;
          background: rgba(3, 15, 30, 0.18);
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
          width: 125px;
          height: 100px;
          left: 50%;
          bottom: 22%;
          transform: translateX(-50%);
          filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.5));
          animation: aircraftTakeoff 2.2s ease-in forwards;
          width: clamp(115px, 16vw, 190px);
          height: auto;
          right: 3%;
          bottom: 17%;
          filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.35));
          animation: aircraftTakeoff 2.6s cubic-bezier(.45, 0, .75, .5) forwards;
        }
        .plane-trail {
        .aircraft-trail {
          position: absolute;
          width: 170px;
          right: 5%;
          bottom: calc(17% + 35px);
          width: 130px;
          height: 3px;
          left: calc(50% - 190px);
          bottom: calc(22% + 43px);
          background: linear-gradient(90deg, transparent, white);
          background: linear-gradient(90deg, transparent, #e3262e);
          opacity: 0;
          animation: trailTakeoff 2.2s ease-in forwards;
          animation: trailMove 2.6s ease-in forwards;
        }
        .runway-line {
        .takeoff-text {
          position: absolute;
          width: 50%;
          height: 2px;
          left: 25%;
          bottom: 15%;
          background: rgba(255, 255, 255, 0.65);
          box-shadow: 0 0 20px white;
          animation: runwayFade 2.2s ease-in forwards;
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
            transform: translate(-50%, 0) rotate(0deg) scale(0.8);
            right: 3%;
            bottom: 17%;
            transform: translate(0, 0) rotate(0deg) scale(0.85);
            opacity: 0;
          }
          15% {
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
            transform: translate(180%, -105vh) rotate(-18deg) scale(0.35);
            right: 105%;
            bottom: 105%;
            transform: translate(0, 0) rotate(-22deg) scale(0.35);
            opacity: 0;
          }
        }
        @keyframes trailTakeoff {
          0% {
        @keyframes trailMove {
          0%, 15% {
            opacity: 0;
            transform: translateX(-30px);
          }
          30% {
          40% {
            opacity: 0.8;
            transform: translateX(-80px);
          }
          100% {
            opacity: 0;
            transform: translate(230px, -100px);
            transform: translate(-350px, -180px);
          }
        }
        @keyframes runwayFade {
          0%, 60% {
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
            transform: scaleX(1.5);
            transform: translateX(-250px);
          }
        }
        .login-section {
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
          padding: 100px 20px 60px;
          animation: fadeIn 0.8s ease both;
          padding: 105px 20px 65px;
          animation: reveal 0.7s ease both;
        }
        .login-card {
          width: min(100%, 420px);
          background: rgba(255, 255, 255, 0.96);
          width: min(420px, 100%);
          padding: 35px;
          background: rgba(255, 255, 255, 0.97);
          color: #071d35;
          border-radius: 14px;
          padding: 34px;
          box-shadow: 0 20px 65px rgba(0, 0, 0, 0.35);
          border-radius: 12px;
          box-shadow: 0 25px 75px rgba(0, 0, 0, 0.4);
          border-top: 5px solid #e3262e;
        }
        .login-logo {
          margin: 0 auto 18px;
          background: #071d35;
          margin: 0 auto 20px;
        }
        .login-welcome {
        .login-label {
          text-align: center;
          color: #b28b1c;
          color: #e3262e;
          font-size: 10px;
          font-weight: 900;
          letter-spacing: 3px;
          font-weight: 800;
          margin-bottom: 8px;
        }
        .login-card h2 {
          text-align: center;
          font-size: 23px;
          font-size: 25px;
          letter-spacing: 2px;
          margin: 0 0 9px;
          margin: 10px 0;
        }
        .login-description {
        .login-intro {
          text-align: center;
          color: #667085;
          color: #64748b;
          font-size: 13px;
          margin-bottom: 27px;
          margin-bottom: 28px;
        }
        .login-card form label {
        .login-card label {
          display: block;
          margin: 17px 0 8px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          margin: 18px 0 8px;
          color: #263b52;
          font-weight: 900;
        }
        .login-card input {
          width: 100%;
          height: 47px;
          padding: 0 13px;
          border: 1px solid #d5dce5;
          border-radius: 5px;
          outline: none;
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
          border-color: #d4af37;
          box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.13);
          border-color: #e3262e;
          box-shadow: 0 0 0 3px rgba(227, 38, 46, 0.1);
        }
        .password-wrapper {
        .password-box {
          position: relative;
        }
        .password-wrapper input {
        .password-box input {
          padding-right: 65px;
        }
        .show-password {
        .password-toggle {
          position: absolute;
          right: 10px;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          border: none;
          background: transparent;
          color: #53657a;
          color: #071d35;
          font-size: 10px;
          font-weight: 800;
          font-weight: 900;
          cursor: pointer;
        }
        .login-button {
          width: 100%;
          height: 50px;
          margin-top: 25px;
          padding: 15px;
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
        .error-message {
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
@@ -523,28 +660,39 @@ export default function HomePage() {
        .back-button {
          display: block;
          margin: 20px auto 0;
          border: none;
          background: transparent;
          color: #53657a;
          border: none;
          color: #526477;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1px;
          cursor: pointer;
        }
        .page-footer {
        .footer {
          position: absolute;
          z-index: 3;
          bottom: 17px;
          left: 0;
          width: 100%;
          z-index: 2;
          text-align: center;
          color: rgba(255, 255, 255, 0.7);
          color: #cbd5e1;
          font-size: 9px;
          letter-spacing: 1.5px;
        }
        @keyframes fadeIn {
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
@@ -556,37 +704,56 @@ export default function HomePage() {
        }
        @media (max-width: 600px) {
          .brand {
            top: 18px;
            left: 18px;
          .header {
            top: 20px;
            left: 22px;
          }
          .welcome-section h1 {
            letter-spacing: 5px;
          .hero {
            padding: 110px 25px 80px;
          }
          .welcome-section h2 {
            letter-spacing: 1.5px;
          .hero-content {
            width: 100%;
          }
          .welcome-footer {
            letter-spacing: 1.5px;
            margin-top: 38px;
          .hero h1 {
            font-size: clamp(30px, 9vw, 42px);
          }
          .login-card {
            padding: 27px 22px;
          .hero-content p {
            font-size: 13px;
          }
          .aircraft {
            width: 95px;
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
          .plane-trail,
          .runway-line {
          .aircraft-trail,
          .runway,
          .runway-lights,
          .takeoff-text {
            animation-duration: 0.01ms;
          }
        }
