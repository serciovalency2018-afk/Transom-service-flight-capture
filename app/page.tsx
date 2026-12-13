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
