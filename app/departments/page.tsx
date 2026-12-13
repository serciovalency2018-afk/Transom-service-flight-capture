
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

type Department = {
  key: string;
  name: string;
  description: string;
  color: string;
  icon: string;
};

const departments: Department[] = [
  { key: "ramp", name: "RAMP", description: "Ramp & Ground Services", color: "red", icon: "✈" },
  { key: "sorting", name: "SORTING", description: "Baggage & ULD Sorting", color: "navy", icon: "▤" },
  { key: "load_control_ops", name: "LOAD CONTROL / OPS", description: "Load Control & Operations", color: "blue", icon: "▣" },
  { key: "passenger_services", name: "PASSENGER SERVICES", description: "Passenger & Gate Services", color: "red", icon: "♙" },
  { key: "cargo", name: "CARGO", description: "Cargo Operations", color: "navy", icon: "▦" },
];

export default function DepartmentsPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("Authorized User");
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();

        if (error || !user) {
          router.replace("/");
          return;
        }

        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name")
          .eq("id", user.id)
          .maybeSingle();

        if (!active) return;

        setFullName(
          profile?.full_name || user.email || "Authorized User"
        );
      } catch (error) {
        console.error("Profile loading error:", error);
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [router]);

  const handleDepartmentSelect = (department: string) => {
    router.push(`/flights?department=${department}`);
  };

  const handleLogout = async () => {
    if (loggingOut) return;

    setLoggingOut(true);

    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
      return;
    }

    router.replace("/");
  };

  if (loading) {
    return (
      <main className="loading-screen">
        <div className="spinner" />
        <h2>TRANSOM</h2>
        <p>PREPARING YOUR WORKSPACE...</p>

        <style jsx>{`
          .loading-screen {
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            background: #071d35;
            color: white;
            font-family: Arial, sans-serif;
          }
          .spinner {
            width: 43px;
            height: 43px;
            border: 4px solid #ffffff30;
            border-top-color: #e32636;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }
          h2 { letter-spacing: 5px; margin-top: 22px; }
          p { font-size: 11px; letter-spacing: 2px; color: #b8c6d6; }
          @keyframes spin { to { transform: rotate(360deg); } }
        `}</style>
      </main>
    );
  }

  return (
    <main className="dashboard">

      {/* HEADER */}

      <header className="topbar">
        <div className="brand">
          <div className="logo">T</div>
          <div className="brand-text">
            <h1>TRANSOM</h1>
            <p>FLIGHT SERVICE CAPTURE</p>
          </div>
        </div>

        <div className="header-right">
          <div className="online">
            <span />
            SYSTEM ACCESS
          </div>

          <div className="user">
            <div className="avatar">
              {fullName.charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
              <strong>{fullName}</strong>
              <small>Authorized Personnel</small>
            </div>
          </div>

          <button
            className="logout"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? "SIGNING OUT..." : "LOG OUT"}
          </button>
        </div>
      </header>

      {/* WELCOME HERO */}

      <section className="hero">
        <div className="hero-content">
          <div className="welcome-label">
            <span className="red-line" />
            AIRPORT OPERATIONS MANAGEMENT
          </div>

          <h2>
            Welcome to <span>TRANSOM.</span>
          </h2>

          <p>
            Your centralized flight service operations workspace.
            Manage, coordinate and monitor airport ground operations
            across all departments.
          </p>

          <div className="hero-bottom">
            <span className="hero-tag">● SYSTEM READY</span>
            <span className="hero-tag">FIVE CONNECTED DEPARTMENTS</span>
          </div>
        </div>

        <div className="hero-decoration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="plane">✈</div>
          <div className="hero-number">01</div>
          <div className="hero-caption">
            FLIGHT OPERATIONS<br />
            MANAGEMENT SYSTEM
          </div>
        </div>
      </section>

      {/* OPERATIONS OVERVIEW */}

      <section className="overview">
        <div className="section-heading">
          <div>
            <span className="eyebrow">OPERATIONS OVERVIEW</span>
            <h2>Flight Activity</h2>
          </div>
          <span className="live-label">
            <span /> LIVE DATA PENDING
          </span>
        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <div className="stat-icon navy-icon">✈</div>
            <div>
              <p>TOTAL FLIGHTS</p>
              <h3>—</h3>
              <small>Awaiting database connection</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon red-icon">◷</div>
            <div>
              <p>ACTIVE FLIGHTS</p>
              <h3>—</h3>
              <small>Awaiting database connection</small>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue-icon">✓</div>
            <div>
              <p>COMPLETED FLIGHTS</p>
              <h3>—</h3>
              <small>Awaiting database connection</small>
            </div>
          </div>

        </div>
      </section>

      {/* DEPARTMENTS */}

      <section className="departments">

        <div className="section-heading department-heading">
          <div>
            <span className="eyebrow">WORKSPACE ACCESS</span>
            <h2>Select Your Department</h2>
            <p>Choose your assigned department to access its workspace.</p>
          </div>

          <div className="access-badge">
            <span className="access-dot" />
            AUTHORIZED ACCESS
          </div>
        </div>

        <div className="department-grid">

          {departments.map((department, index) => (
            <button
              key={department.key}
              type="button"
              className={`department-card ${department.color}`}
              onClick={() => handleDepartmentSelect(department.key)}
            >
              <div className="card-top">
                <span className="card-number">
                  0{index + 1}
                </span>
                <span className="card-arrow">↗</span>
              </div>

              <div className="department-icon">
                {department.icon}
              </div>

              <div className="card-content">
                <h3>{department.name}</h3>
                <p>{department.description}</p>
              </div>

              <div className="card-bottom">
                <span>OPEN WORKSPACE</span>
                <span className="bottom-arrow">→</span>
              </div>
            </button>
          ))}

        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <div className="footer-brand">
          <strong>TRANSOM</strong>
          <span>FLIGHT SERVICE CAPTURE</span>
        </div>

        <div className="footer-center">
          AIRPORT OPERATIONS MANAGEMENT PLATFORM
        </div>

        <div className="footer-right">
          <span className="footer-dot" />
          AUTHORIZED PERSONNEL ONLY
        </div>
      </footer>

      <style jsx>{`

        * {
          box-sizing: border-box;
        }

        .dashboard {
          min-height: 100vh;
          background: #f2f5f9;
          color: #071d35;
          font-family: Arial, Helvetica, sans-serif;
        }

        /* HEADER */

        .topbar {
          min-height: 82px;
          background: #071d35;
          color: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 5%;
          border-bottom: 3px solid #e32636;
          gap: 20px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 13px;
        }

        .logo {
          width: 48px;
          height: 48px;
          background: #e32636;
          color: white;
          display: grid;
          place-items: center;
          font-size: 30px;
          font-weight: 900;
          border-radius: 7px;
        }

        .brand-text h1 {
          margin: 0;
          font-size: 22px;
          letter-spacing: 4px;
        }

        .brand-text p {
          margin: 5px 0 0;
          font-size: 9px;
          letter-spacing: 2px;
          color: #b9c9d9;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .online {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 9px;
          letter-spacing: 1px;
          color: #dce8f2;
        }

        .online span,
        .access-dot,
        .footer-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #35c98a;
          display: inline-block;
        }

        .user {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #e32636;
          display: grid;
          place-items: center;
          font-weight: bold;
        }

        .user-info strong,
        .user-info small {
          display: block;
        }

        .user-info strong {
          font-size: 12px;
          max-width: 150px;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .user-info small {
          margin-top: 4px;
          font-size: 10px;
          color: #aebfd0;
        }

        .logout {
          padding: 11px 18px;
          border: 1px solid #e32636;
          background: transparent;
          color: white;
          border-radius: 5px;
          font-size: 10px;
          font-weight: bold;
          cursor: pointer;
          transition: .25s;
        }

        .logout:hover {
          background: #e32636;
        }

        .logout:disabled {
          opacity: .6;
          cursor: wait;
        }

        /* HERO */

        .hero {
          margin: 28px auto 0;
          width: 90%;
          min-height: 240px;
          background: linear-gradient(115deg, #071d35, #103d65);
          border-radius: 10px;
          color: white;
          padding: 38px 5%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          overflow: hidden;
        }

        .hero-content {
          max-width: 650px;
          position: relative;
          z-index: 2;
        }

        .welcome-label {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 10px;
          letter-spacing: 2px;
          color: #d7e4ef;
        }

        .red-line {
          width: 30px;
          height: 3px;
          background: #e32636;
        }

        .hero h2 {
          font-size: clamp(27px, 4vw, 42px);
          margin: 20px 0 12px;
          letter-spacing: -.8px;
        }

        .hero h2 span {
          color: #e32636;
        }

        .hero-content > p {
          max-width: 540px;
          color: #d1deeb;
          font-size: 13px;
          line-height: 1.8;
        }

        .hero-bottom {
          display: flex;
          gap: 22px;
          margin-top: 25px;
          flex-wrap: wrap;
        }

        .hero-tag {
          font-size: 9px;
          letter-spacing: 1px;
          color: #d5e1eb;
        }

        .hero-tag:first-child {
          color: #56dfa7;
        }

        .hero-decoration {
          width: 240px;
          height: 190px;
          position: relative;
          display: grid;
          place-items: center;
          flex-shrink: 0;
        }

        .orbit {
          position: absolute;
          width: 165px;
          height: 165px;
          border: 1px solid #ffffff20;
          border-radius: 50%;
        }

        .orbit-two {
          width: 120px;
          height: 120px;
          border-color: #e3263670;
        }

        .plane {
          font-size: 76px;
          color: white;
          transform: rotate(-15deg);
          z-index: 1;
        }

        .hero-number {
          position: absolute;
          right: 0;
          top: 0;
          font-size: 54px;
          font-weight: 900;
          color: #ffffff15;
        }

        .hero-caption {
          position: absolute;
          bottom: 0;
          right: 0;
          font-size: 8px;
          letter-spacing: 2px;
          line-height: 1.8;
          color: #b5c9db;
          text-align: right;
        }

        /* SECTIONS */

        .overview,
        .departments {
          width: 90%;
          margin: 35px auto;
        }

        .section-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 19px;
          gap: 15px;
        }

        .eyebrow {
          color: #e32636;
          font-size: 9px;
          font-weight: bold;
          letter-spacing: 2px;
        }

        .section-heading h2 {
          font-size: 23px;
          margin: 7px 0 0;
        }

        .live-label {
          font-size: 9px;
          color: #697d91;
          letter-spacing: 1px;
        }

        .live-label span {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #e3a329;
          margin-right: 6px;
        }

        /* STAT CARDS */

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }

        .stat-card {
          min-height: 110px;
          background: white;
          border: 1px solid #e2e8ef;
          border-radius: 8px;
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 20px;
          box-shadow: 0 3px 12px #071d3508;
        }

        .stat-icon {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          border-radius: 8px;
          font-size: 23px;
        }

        .navy-icon {
          color: #071d35;
          background: #e8edf4;
        }

        .red-icon {
          color: #e32636;
          background: #fff0f1;
        }

        .blue-icon {
          color: #1761a0;
          background: #e9f2fc;
        }

        .stat-card p {
          font-size: 10px;
          font-weight: bold;
          letter-spacing: 1px;
          margin: 0 0 8px;
          color: #62748a;
        }

        .stat-card h3 {
          font-size: 25px;
          margin: 0 0 5px;
        }

        .stat-card small {
          font-size: 9px;
          color: #8b99a9;
        }

        /* DEPARTMENTS */

        .department-heading {
          margin-bottom: 20px;
        }

        .department-heading p {
          font-size: 12px;
          color: #758397;
          margin: 8px 0 0;
        }

        .access-badge {
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 15px;
          background: white;
          border: 1px solid #e2e8ef;
          border-radius: 5px;
          font-size: 9px;
          font-weight: bold;
          letter-spacing: 1px;
        }

        .department-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 15px;
        }

        .department-card {
          min-height: 235px;
          padding: 17px;
          border: 1px solid #e0e6ed;
          border-radius: 8px;
          background: white;
          text-align: left;
          display: flex;
          flex-direction: column;
          color: #071d35;
          cursor: pointer;
          transition: transform .25s, box-shadow .25s, border-color .25s;
          position: relative;
          overflow: hidden;
        }

        .department-card::before {
          content: "";
          height: 4px;
          width: 100%;
          position: absolute;
          top: 0;
          left: 0;
          background: #071d35;
        }

        .department-card.red::before {
          background: #e32636;
        }

        .department-card.blue::before {
          background: #2473b8;
        }

        .department-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 12px 25px #071d351a;
          border-color: #c6d3e0;
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .card-number {
          font-size: 10px;
          color: #9aa8b8;
          font-weight: bold;
          letter-spacing: 1px;
        }

        .card-arrow {
          color: #e32636;
          font-size: 20px;
        }

        .department-icon {
          width: 49px;
          height: 49px;
          margin: 16px 0;
          border-radius: 8px;
          display: grid;
          place-items: center;
          background: #eef2f7;
          color: #071d35;
          font-size: 27px;
        }

        .red .department-icon {
          background: #fff0f1;
          color: #e32636;
        }

        .blue .department-icon {
          background: #eaf3fb;
          color: #2473b8;
        }

        .card-content h3 {
          font-size: 13px;
          line-height: 1.4;
          margin: 0;
          font-weight: 800;
        }

        .card-content p {
          color: #7b8999;
          font-size: 10px;
          line-height: 1.5;
          margin: 7px 0 0;
        }

        .card-bottom {
          border-top: 1px solid #edf0f4;
          margin-top: auto;
          padding-top: 13px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 8px;
          letter-spacing: 1px;
          font-weight: bold;
          color: #697b90;
        }

        .bottom-arrow {
          font-size: 17px;
          color: #e32636;
        }

        /* FOOTER */

        .footer {
          min-height: 75px;
          margin-top: 45px;
          padding: 18px 5%;
          background: #071d35;
          color: white;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 15px;
          border-top: 3px solid #e32636;
        }

        .footer-brand strong,
        .footer-brand span {
          display: block;
        }

        .footer-brand strong {
          letter-spacing: 3px;
          font-size: 14px;
        }

        .footer-brand span {
          font-size: 8px;
          letter-spacing: 1px;
          margin-top: 4px;
          color: #b5c4d4;
        }

        .footer-center,
        .footer-right {
          font-size: 8px;
          letter-spacing: 1px;
          color: #b5c4d4;
        }

        .footer-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* TABLET */

        @media (max-width: 1050px) {
          .department-grid {
            grid-template-columns: repeat(3, 1fr);
          }

          .hero-decoration {
            width: 180px;
          }

          .department-card {
            min-height: 220px;
          }
        }

        @media (max-width: 700px) {
          .topbar {
            flex-wrap: wrap;
            padding: 14px 5%;
          }

          .header-right {
            width: 100%;
            justify-content: space-between;
            gap: 10px;
          }

          .online {
            display: none;
          }

          .hero {
            min-height: 220px;
            padding: 28px 6%;
          }

          .hero-decoration {
            display: none;
          }

          .overview,
          .departments {
            width: 90%;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .department-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .access-badge {
            display: none;
          }

          .footer {
            flex-direction: column;
            align-items: flex-start;
          }

          .footer-center {
            display: none;
          }
        }

        @media (max-width: 400px) {
          .department-grid {
            grid-template-columns: 1fr;
          }

          .user-info {
            display: none;
          }

          .brand-text h1 {
            font-size: 18px;
          }
        }


        /* POLISHED DASHBOARD FINISH */
        .dashboard {
          background: #f4f6fa;
          background-image: radial-gradient(#dce4ee 0.7px, transparent 0.7px);
          background-size: 18px 18px;
        }

        .topbar {
          position: sticky;
          top: 0;
          z-index: 20;
          min-height: 78px;
          padding-left: clamp(18px, 5vw, 76px);
          padding-right: clamp(18px, 5vw, 76px);
          box-shadow: 0 5px 22px #071d3518;
        }

        .logo {
          box-shadow: 0 5px 14px #e3263640;
          border-radius: 10px;
        }

        .logout {
          border-radius: 7px;
          letter-spacing: .7px;
        }

        .hero {
          width: min(90%, 1440px);
          min-height: 260px;
          margin-top: 32px;
          padding: clamp(28px, 4vw, 54px);
          border: 1px solid #1d4b70;
          border-radius: 14px;
          background: linear-gradient(115deg, #06182d 0%, #0b2c4c 58%, #124b73 100%);
          box-shadow: 0 16px 38px #071d351c;
        }

        .hero h2 {
          line-height: 1.15;
          font-weight: 800;
        }

        .hero-content > p {
          font-size: 14px;
          max-width: 590px;
        }

        .hero-decoration {
          width: 260px;
          height: 205px;
        }

        .plane {
          filter: drop-shadow(0 8px 16px #00000035);
        }

        .overview,
        .departments {
          width: min(90%, 1440px);
        }

        .section-heading h2 {
          font-size: clamp(21px, 2vw, 26px);
          font-weight: 800;
          letter-spacing: -.4px;
        }

        .stat-card {
          min-height: 122px;
          border-radius: 11px;
          padding: 22px;
          box-shadow: 0 6px 20px #071d3508;
          transition: transform .2s ease, box-shadow .2s ease;
        }

        .stat-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 25px #071d3512;
        }

        .stat-icon {
          width: 52px;
          height: 52px;
          border-radius: 11px;
        }

        .department-grid {
          gap: 18px;
        }

        .department-card {
          min-height: 248px;
          padding: 19px;
          border-radius: 11px;
          box-shadow: 0 5px 18px #071d3508;
        }

        .department-card:focus-visible,
        .logout:focus-visible {
          outline: 3px solid #e32636;
          outline-offset: 3px;
        }

        .department-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 16px 30px #071d3518;
        }

        .department-icon {
          width: 54px;
          height: 54px;
          border-radius: 12px;
          margin: 18px 0;
        }

        .card-content h3 {
          font-size: 13px;
          letter-spacing: .25px;
        }

        .card-content p {
          font-size: 11px;
        }

        .card-bottom {
          padding-top: 15px;
        }

        .access-badge {
          border-radius: 7px;
          box-shadow: 0 3px 12px #071d3508;
        }

        .footer {
          margin-top: 52px;
          min-height: 82px;
          padding-left: clamp(18px, 5vw, 76px);
          padding-right: clamp(18px, 5vw, 76px);
        }

        @media (max-width: 1050px) {
          .department-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }

        @media (max-width: 700px) {
          .topbar {
            position: relative;
          }
          .hero,
          .overview,
          .departments {
            width: 92%;
          }
          .hero {
            margin-top: 18px;
            border-radius: 11px;
          }
          .section-heading {
            align-items: flex-start;
          }
          .department-grid {
            gap: 12px;
          }
          .department-card {
            min-height: 220px;
            padding: 15px;
          }
        }

        @media (max-width: 400px) {
          .department-grid {
            grid-template-columns: 1fr;
          }
          .department-card {
            min-height: 205px;
          }
        }

      `}</style>

    </main>
  );
}
