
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
    strokeWidth: 3,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "ramp":
      return (
        <svg {...common}>
          <path d="M11 44h42M16 44l5-12h18l7 12" />
          <circle cx="20" cy="48" r="5" />
          <circle cx="45" cy="48" r="5" />
          <path d="M25 32l8-13 8 13M30 25h9M34 19l5-5" />
        </svg>
      );

    case "sorting":
      return (
        <svg {...common}>
          <rect x="8" y="32" width="48" height="10" rx="2" />
          <circle cx="17" cy="48" r="4" />
          <circle cx="31" cy="48" r="4" />
          <circle cx="45" cy="48" r="4" />
          <rect x="17" y="17" width="15" height="12" rx="2" />
          <path d="M40 17h10M45 12v10" />
        </svg>
      );

    case "load":
      return (
        <svg {...common}>
          <rect x="13" y="9" width="38" height="46" rx="4" />
          <path d="M22 20h20M22 29h8M22 39h8M35 34l4 4 8-9M43 47h8M47 43v8" />
        </svg>
      );

    case "passenger":
      return (
        <svg {...common}>
          <circle cx="20" cy="18" r="5" />
          <path d="M20 23v15M13 31h14M15 46l5-8 5 8" />
          <rect x="33" y="16" width="19" height="30" rx="2" />
          <path d="M37 24h11M37 31h11M37 38h7" />
        </svg>
      );

    case "cargo":
      return (
        <svg {...common}>
          <path d="M8 45h48M13 45V31h20v14M33 35h18v10M17 31l8-13 8 13" />
          <rect x="39" y="21" width="12" height="10" />
          <path d="M43 21v-5M47 21v-5" />
        </svg>
      );

    default:
      return null;
  }
}

export default function DepartmentsPage() {
  const router = useRouter();

  const [fullName, setFullName] = useState("Authorized User");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError || !user) {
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
        if (active) {
          setLoading(false);
        }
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
    await supabase.auth.signOut();
    router.replace("/");
  };

  if (loading) {
    return (
      <main className="department-page">
        <div className="department-loading">
          <div className="department-spinner" />
          <p>PREPARING YOUR WORKSPACE...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="department-page">

      {/* HEADER */}

      <header className="department-header">
        <div className="transom-brand">
          <div className="transom-logo">T</div>

          <div>
            <h1>TRANSOM</h1>
            <p>FLIGHT SERVICE CAPTURE</p>
          </div>
        </div>

        <div className="header-user-area">
          <div className="user-display">
            <span className="user-status-dot" />
            <span>{fullName}</span>
          </div>

          <button
            type="button"
            className="department-logout"
            onClick={handleLogout}
          >
            LOG OUT
          </button>
        </div>
      </header>

      {/* WELCOME SECTION */}

      <section className="department-hero">
        <div className="hero-content">
          <div className="hero-red-line" />

          <p className="hero-eyebrow">
            WELCOME TO TRANSOM
          </p>

          <h2>Flight Service Capture</h2>

          <p>
            One platform. Five departments. Connected airport operations.
          </p>
        </div>
      </section>

      {/* DEPARTMENT SELECTION */}

      <section className="department-panel">
        <div className="department-panel-header">
          <div>
            <p className="panel-eyebrow">
              WORKSPACE ACCESS
            </p>

            <h2>Select Your Department</h2>

            <p className="panel-description">
              Choose your assigned department to continue.
            </p>
          </div>

          <div className="panel-access-label">
            AUTHORIZED ACCESS
          </div>
        </div>

        <div className="department-grid">
          {departments.map((department) => (
            <button
              key={department.key}
              type="button"
              className={`department-card ${department.color}`}
              onClick={() =>
                handleDepartmentSelect(department.key)
              }
            >
              <div className="department-icon-wrapper">
                <DepartmentIcon type={department.icon} />
              </div>

              <div className="department-card-content">
                <h3>{department.name}</h3>
                <p>{department.description}</p>
              </div>

              <div className="department-arrow">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h13" />
                  <path d="M13 6l6 6-6 6" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* FOOTER */}

      <footer className="department-footer">
        <div>TRANSOM FLIGHT SERVICE CAPTURE</div>

        <div className="footer-red-line" />

        <span>Authorized Personnel Only</span>
      </footer>

    </main>
  );
}
