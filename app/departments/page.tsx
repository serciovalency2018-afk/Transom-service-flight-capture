
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

type Department = {
  key: string;
  name: string;
  description: string;
  color: "red" | "blue" | "navy";
  icon: "ramp" | "sorting" | "load" | "passenger" | "cargo";
};

const departments: Department[] = [
  {
    key: "ramp",
    name: "RAMP",
    description: "Ramp & Ground Services",
    color: "red",
    icon: "ramp",
  },
  {
    key: "sorting",
    name: "SORTING",
    description: "Baggage & ULD Sorting",
    color: "navy",
    icon: "sorting",
  },
  {
    key: "load_control_ops",
    name: "LOAD CONTROL / OPS",
    description: "Load Control & Operations",
    color: "blue",
    icon: "load",
  },
  {
    key: "passenger_services",
    name: "PASSENGER SERVICES",
    description: "Passenger & Gate Services",
    color: "red",
    icon: "passenger",
  },
  {
    key: "cargo",
    name: "CARGO",
    description: "Cargo Operations",
    color: "navy",
    icon: "cargo",
  },
];

function DepartmentIcon({ type }: { type: Department["icon"] }) {
  const common = {
    viewBox: "0 0 64 64",
    className: "department-svg",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  if (type === "ramp") {
    return (
      <svg {...common}>
        <path d="M8 43h48" />
        <path d="M13 43l5-12h25l8 12" />
        <circle cx="20" cy="47" r="5" />
        <circle cx="45" cy="47" r="5" />
        <path d="M24 31l9-15 9 15" />
        <path d="M29 24h9" />
        <path d="M35 17l8-7" />
        <path d="M15 36l-5-5" />
      </svg>
    );
  }

  if (type === "sorting") {
    return (
      <svg {...common}>
        <rect x="9" y="33" width="46" height="9" rx="3" />
        <circle cx="17" cy="49" r="4" />
        <circle cx="32" cy="49" r="4" />
        <circle cx="47" cy="49" r="4" />
        <rect x="17" y="15" width="18" height="16" rx="2" />
        <path d="M21 15v-5h10v5" />
        <path d="M42 15h10v16H39" />
      </svg>
    );
  }

  if (type === "load") {
    return (
      <svg {...common}>
        <rect x="12" y="8" width="35" height="47" rx="4" />
        <path d="M22 8V5h15v3" />
        <path d="M20 20h18" />
        <path d="M20 29h8" />
        <path d="M20 39h8" />
        <path d="M32 36l5 5 11-13" />
        <path d="M43 48h9" />
      </svg>
    );
  }

  if (type === "passenger") {
    return (
      <svg {...common}>
        <circle cx="18" cy="15" r="6" />
        <path d="M18 22v17" />
        <path d="M10 30h16" />
        <path d="M12 48l6-10 6 10" />
        <circle cx="43" cy="15" r="6" />
        <path d="M43 22v15" />
        <path d="M32 38h24" />
        <path d="M32 44h24" />
        <path d="M36 38v12" />
        <path d="M52 38v12" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="9" y="25" width="24" height="20" rx="2" />
      <path d="M14 25v-5h14v5" />
      <path d="M33 32h12l9 9v4H33z" />
      <circle cx="20" cy="49" r="4" />
      <circle cx="44" cy="49" r="4" />
      <path d="M14 31h14" />
      <path d="M38 37h8" />
    </svg>
  );
}

function GridIcon() {
  return (
    <div className="grid-icon">
      {Array.from({ length: 9 }).map((_, i) => (
        <span key={i} />
      ))}
    </div>
  );
}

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
          .single();

        if (!active) return;

        if (profile?.full_name) {
          setFullName(profile.full_name);
        } else if (user.email) {
          setFullName(user.email);
        }

        setLoading(false);
      } catch {
        router.replace("/");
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
      setLoggingOut(false);
      alert("Logout failed. Please try again.");
      return;
    }

    router.replace("/");
  };

  if (loading) {
    return (
      <main className="department-page">
        <div className="department-loading">
          <div className="loading-spinner" />
          <p>Loading TRANSOM...</p>
        </div>

        <style jsx>{`
          .department-page {
            min-height: 100vh;
            background: #071d35;
            display: grid;
            place-items: center;
            color: white;
            font-family: Arial, sans-serif;
          }
          .department-loading {
            text-align: center;
          }
          .loading-spinner {
            width: 38px;
            height: 38px;
            border: 3px solid #ffffff40;
            border-top-color: #e32636;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
            margin: auto;
          }
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}</style>
      </main>
    );
  }

  return (
    <main className="department-page">

      {/* TOP NAVIGATION */}
      <header className="top-header">
        <div className="brand">
          <h1>TR<span>A</span>NSOM</h1>
          <p>FLIGHT SERVICE CAPTURE</p>
        </div>

        <div className="header-right">
          <div className="user-name">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10Zm-9 9a9 9 0 0 1 18 0H3Z" />
            </svg>
            <span>{fullName}</span>
            <span className="down-arrow">⌄</span>
          </div>

          <div className="header-divider" />

          <button
            className="logout-button"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
              <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
            </svg>
            {loggingOut ? "LOGGING OUT..." : "LOGOUT"}
          </button>
        </div>
      </header>

      {/* WELCOME SECTION */}
      <section className="welcome-section">
        <h2>WELCOME, {fullName}</h2>
        <div className="welcome-line" />
        <p>SELECT DEPARTMENT</p>
      </section>

      {/* MAIN DEPARTMENT PANEL */}
      <section className="department-panel">

        <div className="panel-heading">
          <div className="panel-title">
            <GridIcon />
            <div>
              <h2>SELECT DEPARTMENT</h2>
              <p>Choose the department you want to access.</p>
            </div>
          </div>
        </div>

        <div className="panel-progress">
          <span />
        </div>

        <div className="department-grid">
          {departments.map((department) => (
            <button
              key={department.key}
              className={`department-card ${department.color}`}
              onClick={() => handleDepartmentSelect(department.key)}
            >
              <div className="department-icon-wrapper">
                <DepartmentIcon type={department.icon} />
              </div>

              <div className="department-card-content">
                <h3>{department.name}</h3>
                <p>{department.description}</p>
              </div>

              <div className="department-arrow">
                <svg viewBox="0 0 24 24" fill="none"
                  stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="department-footer">
        <div>TRANSOM Flight Service Capture</div>
        <div className="footer-red-line" />
        <span>Authorized Personnel Only</span>
      </footer>

      <style jsx>{`
        .department-page {
          min-height: 100vh;
          width: 100%;
          position: relative;
          overflow-x: hidden;
          font-family: Arial, Helvetica, sans-serif;
          color: #071d35;
          background:
            linear-gradient(
              90deg,
              rgba(3, 20, 43, 0.78),
              rgba(4, 25, 52, 0.48),
              rgba(3, 17, 37, 0.72)
            ),
            linear-gradient(rgba(5, 24, 49, 0.2), rgba(2, 12, 27, 0.65)),
            url("/transom-airport.jpg") center center / cover no-repeat,
            #071d35;
          display: flex;
          flex-direction: column;
        }

        .top-header {
          min-height: 82px;
          width: 100%;
          padding: 10px 30px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: rgba(5, 28, 59, 0.96);
          border-bottom: 4px solid #e32636;
          color: white;
          position: relative;
          z-index: 2;
        }

        .brand h1 {
          font-size: 35px;
          line-height: 34px;
          letter-spacing: 2px;
          font-weight: 900;
          margin: 0;
        }

        .brand h1 span {
          color: #e32636;
        }

        .brand p {
          font-size: 10px;
          letter-spacing: 3px;
          margin: 2px 0 0;
          font-weight: 600;
        }

        .header-right {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .user-name {
          display: flex;
          align-items: center;
          gap: 9px;
          font-size: 12px;
          font-weight: 600;
        }

        .user-name svg {
          width: 17px;
          height: 17px;
        }

        .down-arrow {
          font-size: 17px;
        }

        .header-divider {
          height: 30px;
          width: 1px;
          background: rgba(255,255,255,0.45);
        }

        .logout-button {
          display: flex;
          align-items: center;
          gap: 9px;
          background: transparent;
          border: 0;
          color: white;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .logout-button svg {
          width: 21px;
          height: 21px;
        }

        .logout-button:hover {
          color: #ff646d;
        }

        .logout-button:disabled {
          opacity: 0.6;
          cursor: wait;
        }

        .welcome-section {
          padding: 46px 3.5% 27px;
          color: white;
        }

        .welcome-section h2 {
          margin: 0;
          font-size: clamp(23px, 3vw, 34px);
          font-weight: 800;
          letter-spacing: 0.2px;
        }

        .welcome-line {
          width: 70px;
          height: 4px;
          background: #e32636;
          margin-top: 12px;
          border-radius: 3px;
        }

        .welcome-section p {
          font-size: 13px;
          letter-spacing: 2px;
          margin: 11px 0 0;
          color: #e8edf5;
        }

        .department-panel {
          width: 94%;
          max-width: 1500px;
          margin: 0 auto 25px;
          padding: 25px 22px 20px;
          background: rgba(255, 255, 255, 0.97);
          border-radius: 9px;
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
        }

        .panel-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .panel-title {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .panel-title h2 {
          margin: 0;
          font-size: 24px;
          font-weight: 900;
          color: #071d35;
        }

        .panel-title p {
          margin: 5px 0 0;
          color: #77808c;
          font-size: 13px;
        }

        .grid-icon {
          display: grid;
          grid-template-columns: repeat(3, 8px);
          gap: 4px;
        }

        .grid-icon span {
          width: 8px;
          height: 8px;
          background: #071d35;
          border-radius: 2px;
        }

        .grid-icon span:nth-child(3n) {
          background: #e32636;
        }

        .panel-progress {
          width: 100%;
          height: 4px;
          margin: 16px 0 21px;
          background: #e6e9ed;
          border-radius: 5px;
          overflow: hidden;
        }

        .panel-progress span {
          display: block;
          width: 58%;
          height: 100%;
          background: linear-gradient(90deg, #e32636 0 20%, #0870b5 20% 100%);
        }

        .department-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 15px;
        }

        .department-card {
          min-height: 148px;
          padding: 13px 13px;
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          text-align: left;
          border: 1px solid #dfe3e8;
          border-left: 6px solid #071d35;
          border-radius: 7px;
          background: linear-gradient(145deg, #ffffff, #f5f6f8);
          cursor: pointer;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
          color: #071d35;
        }

        .department-card.red {
          border-left-color: #e32636;
        }

        .department-card.blue {
          border-left-color: #0870b5;
        }

        .department-card.navy {
          border-left-color: #071d35;
        }

        .department-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(7, 29, 53, 0.13);
        }

        .department-icon-wrapper {
          width: 66px;
          height: 66px;
          display: grid;
          place-items: center;
          border-radius: 50%;
          background: #071d35;
          color: white;
          margin-bottom: 10px;
        }

        .red .department-icon-wrapper {
          background: #e32636;
        }

        .blue .department-icon-wrapper {
          background: #0870b5;
        }

        .navy .department-icon-wrapper {
          background: #071d35;
        }

        .department-svg {
          width: 43px;
          height: 43px;
        }

        .department-card-content {
          padding-right: 26px;
        }

        .department-card-content h3 {
          margin: 0;
          font-size: 15px;
          line-height: 1.3;
          font-weight: 900;
          color: #071d35;
        }

        .department-card-content p {
          margin: 5px 0 0;
          color: #727b87;
          font-size: 11px;
          line-height: 1.4;
        }

        .department-arrow {
          position: absolute;
          right: 12px;
          bottom: 12px;
          width: 33px;
          height: 33px;
          display: grid;
          place-items: center;
          background: #0a315f;
          border-radius: 50%;
          color: white;
        }

        .department-arrow svg {
          width: 19px;
          height: 19px;
        }

        .department-footer {
          margin-top: auto;
          padding: 27px 15px 28px;
          text-align: center;
          color: white;
          font-size: 10px;
          font-weight: 600;
        }

        .footer-red-line {
          width: 90px;
          height: 3px;
          background: #e32636;
          margin: 8px auto;
        }

        .department-footer span {
          color: #d1d9e5;
          font-size: 10px;
          font-weight: 400;
        }

        .department-loading {
          color: white;
        }

        @media (max-width: 900px) {
          .department-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }

          .department-card {
            min-height: 150px;
          }

          .welcome-section {
            padding-top: 35px;
          }
        }

        @media (max-width: 550px) {
          .top-header {
            padding: 12px 15px;
            min-height: 70px;
          }

          .brand h1 {
            font-size: 25px;
            line-height: 27px;
          }

          .brand p {
            font-size: 7px;
            letter-spacing: 2px;
          }

          .header-right {
            gap: 10px;
          }

          .user-name {
            font-size: 10px;
            gap: 5px;
            max-width: 125px;
          }

          .user-name span:first-of-type {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            max-width: 85px;
          }

          .header-divider {
            height: 24px;
          }

          .logout-button {
            font-size: 10px;
            gap: 4px;
          }

          .logout-button svg {
            width: 17px;
          }

          .welcome-section {
            padding: 32px 5% 22px;
          }

          .welcome-section h2 {
            font-size: 23px;
          }

          .department-panel {
            width: 92%;
            padding: 20px 13px;
          }

          .panel-title {
            gap: 10px;
          }

          .panel-title h2 {
            font-size: 19px;
          }

          .panel-title p {
            font-size: 11px;
          }

          .department-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }

          .department-card {
            min-height: 130px;
          }

          .department-icon-wrapper {
            width: 57px;
            height: 57px;
          }

          .department-svg {
            width: 37px;
            height: 37px;
          }

          .department-footer {
            padding: 22px 10px;
          }
        }
      `}</style>
    </main>
  );
}
