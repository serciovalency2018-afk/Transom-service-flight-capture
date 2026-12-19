
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

type Flight = {
  id: string;
  flight_number: string;
  aircraft: string;
  flight_registration: string | null;
  aircraft_type: string | null;
  route: string;
  flight_category: string | null;
  flight_date: string;
  status: string;
};

type Profile = {
  id: string;
  full_name: string;
  role: string;
  department: string;
};

export default function FlightsPage() {
  const router = useRouter();

  const [department, setDepartment] = useState("load_control_ops");
  const [flights, setFlights] = useState<Flight[]>([]);
  const [profile, setProfile] = useState<Profile | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [flightNumber, setFlightNumber] = useState("");
  const [flightRegistration, setFlightRegistration] = useState("");
  const [aircraftType, setAircraftType] = useState("");
  const [route, setRoute] = useState("");
  const [flightCategory, setFlightCategory] = useState("Domestic");
  const [flightDate, setFlightDate] = useState("");
  const [status, setStatus] = useState("Scheduled");

  const userDepartment = (profile?.department || "")
    .trim()
    .toLowerCase()
    .replace(/[\s/-]+/g, "_");

  const canManageFlights =
    userDepartment === "load_control_ops" ||
    userDepartment === "load_control";

  useEffect(() => {
    const currentDepartment =
      new URLSearchParams(window.location.search).get("department") ||
      "load_control_ops";

    setDepartment(currentDepartment);
    loadPage();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadPage() {
    setLoading(true);
    setError("");

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        router.replace("/");
        return;
      }

      const { data: profileData, error: profileError } =
        await supabase
          .from("profiles")
          .select("id, full_name, role, department")
          .eq("id", user.id)
          .single();

      if (profileError) throw profileError;

      setProfile(profileData);

      const { data: flightData, error: flightError } =
        await supabase
          .from("flights")
          .select(
            "id, flight_number, aircraft, flight_registration, aircraft_type, route, flight_category, flight_date, status"
          )
          .order("flight_date", { ascending: false });

      if (flightError) throw flightError;

      setFlights(flightData || []);
    } catch (err: unknown) {
      setError(
        err instanceof Error ? err.message : "Failed to load flights."
      );
    } finally {
      setLoading(false);
    }
  }

  async function addFlight(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!canManageFlights) {
      setError("You are not authorized to add flights.");
      return;
    }

    if (
      !flightNumber.trim() ||
      !flightRegistration.trim() ||
      !aircraftType.trim() ||
      !route.trim() ||
      !flightDate ||
      !flightCategory
    ) {
      setError("Please fill in all required flight details.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const { data, error: insertError } = await supabase
        .from("flights")
        .insert({
          flight_number: flightNumber.trim().toUpperCase(),
          flight_registration: flightRegistration.trim().toUpperCase(),

          // Keep the existing aircraft field for compatibility
          // with the current flight capture page.
          aircraft: flightRegistration.trim().toUpperCase(),

          aircraft_type: aircraftType.trim().toUpperCase(),
          route: route.trim().toUpperCase(),
          flight_category: flightCategory,
          flight_date: flightDate,
          status,
        })
        .select(
          "id, flight_number, aircraft, flight_registration, aircraft_type, route, flight_category, flight_date, status"
        )
        .single();

      if (insertError) {
        throw new Error(
          `Supabase error: ${insertError.message}`
        );
      }

      setFlights((previous) => [data, ...previous]);

      setFlightNumber("");
      setFlightRegistration("");
      setAircraftType("");
      setRoute("");
      setFlightCategory("Domestic");
      setFlightDate("");
      setStatus("Scheduled");
      setShowForm(false);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while adding the flight."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteFlight(id: string) {
    if (!canManageFlights) {
      setError("You are not authorized to delete flights.");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this flight?"
    );

    if (!confirmed) return;

    setDeletingId(id);
    setError("");

    try {
      const { error: deleteError } = await supabase
        .from("flights")
        .delete()
        .eq("id", id);

      if (deleteError) {
        throw new Error(
          `Supabase error: ${deleteError.message}`
        );
      }

      setFlights((previous) =>
        previous.filter((flight) => flight.id !== id)
      );
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to delete flight."
      );
    } finally {
      setDeletingId(null);
    }
  }

  function openFlight(id: string) {
    router.push(
      `/flight/${id}?department=${encodeURIComponent(department)}`
    );
  }

  function formatDate(value: string) {
    if (!value) return "-";

    const date = new Date(value + "T00:00:00");

    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  if (loading) {
    return (
      <main className="loading-screen">
        <div className="loader" />
        <p>Loading flights...</p>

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

          .loader {
            width: 38px;
            height: 38px;
            border: 4px solid #ffffff40;
            border-top-color: #e3262e;
            border-radius: 50%;
            animation: spin 0.8s linear infinite;
          }

          @keyframes spin {
            to {
              transform: rotate(360deg);
            }
          }
        `}</style>
      </main>
    );
  }

  return (
    <main className="page">
      <header className="topbar">
        <div>
          <div className="brand">TRANSOM</div>
          <div className="subtitle">FLIGHT SERVICE CAPTURE</div>
        </div>

        <button
          className="back-button"
          onClick={() => router.push("/depertment")}
        >
          ← Departments
        </button>
      </header>

      <section className="content">
        <div className="heading-row">
          <div>
            <p className="eyebrow">FLIGHT OPERATIONS</p>
            <h1>Flights</h1>
            <p className="description">
              Select a flight to continue with service capture.
            </p>
          </div>

          {canManageFlights && (
            <button
              className="add-button"
              onClick={() => {
                setError("");
                setShowForm(!showForm);
              }}
            >
              {showForm ? "Close" : "+ Add Flight"}
            </button>
          )}
        </div>

        {error && <div className="error-message">{error}</div>}

        {showForm && canManageFlights && (
          <form className="flight-form" onSubmit={addFlight}>
            <h2>Add New Flight</h2>

            <div className="form-grid">
              <label>
                Flight Number
                <input
                  value={flightNumber}
                  onChange={(e) => setFlightNumber(e.target.value)}
                  placeholder="e.g. TC110"
                  required
                />
              </label>

              <label>
                Flight Registration
                <input
                  value={flightRegistration}
                  onChange={(e) =>
                    setFlightRegistration(e.target.value)
                  }
                  placeholder="e.g. 5H-TCG"
                  required
                />
              </label>

              <label>
                Flight Route
                <input
                  value={route}
                  onChange={(e) => setRoute(e.target.value)}
                  placeholder="e.g. DAR - MWZ"
                  required
                />
              </label>

              <label>
                Aircraft Type
                <input
                  value={aircraftType}
                  onChange={(e) => setAircraftType(e.target.value)}
                  placeholder="e.g. Q400"
                  required
                />
              </label>

              <label>
                Flight Category
                <select
                  value={flightCategory}
                  onChange={(e) => setFlightCategory(e.target.value)}
                  required
                >
                  <option value="International">International</option>
                  <option value="Domestic">Domestic</option>
                  <option value="Regional">Regional</option>
                </select>
              </label>

              <label>
                Flight Date
                <input
                  type="date"
                  value={flightDate}
                  onChange={(e) => setFlightDate(e.target.value)}
                  required
                />
              </label>

              <label>
                Status
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </label>
            </div>

            <button
              className="save-button"
              type="submit"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Flight"}
            </button>
          </form>
        )}

        <div className="flight-count">
          <span>Available Flights</span>
          <strong>{flights.length}</strong>
        </div>

        {flights.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✈</div>
            <h2>No Flights Available</h2>
            <p>
              There are currently no flights registered in the system.
            </p>
          </div>
        ) : (
          <div className="flight-list">
            {flights.map((flight) => (
              <article className="flight-card" key={flight.id}>
                <div className="plane-icon">✈</div>

                <div className="flight-info">
                  <h2>{flight.flight_number}</h2>
                  <p>
                    Registration:{" "}
                    {flight.flight_registration || flight.aircraft}
                  </p>
                  <p>
                    Aircraft Type: {flight.aircraft_type || "-"}
                  </p>
                  <p>Route: {flight.route}</p>
                  <p>
                    Category: {flight.flight_category || "-"}
                  </p>
                  <span>{formatDate(flight.flight_date)}</span>
                </div>

                <div className="flight-actions">
                  <span
                    className={`status ${(flight.status || "")
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    {flight.status}
                  </span>

                  <button
                    className="open-button"
                    onClick={() => openFlight(flight.id)}
                  >
                    Open →
                  </button>

                  {canManageFlights && (
                    <button
                      className="delete-button"
                      disabled={deletingId === flight.id}
                      onClick={() => deleteFlight(flight.id)}
                    >
                      {deletingId === flight.id
                        ? "Deleting..."
                        : "Delete"}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <footer>TRANSOM FLIGHT SERVICE CAPTURE</footer>

      <style jsx>{`
        * {
          box-sizing: border-box;
        }

        .page {
          width: 100%;
          min-height: 100vh;
          margin: 0;
          padding: 0;
          background: #f3f6fa;
          color: #071d35;
          font-family: Arial, Helvetica, sans-serif;
        }

        .topbar {
          min-height: 82px;
          padding: 16px 5%;
          background: #071d35;
          color: white;
          border-bottom: 4px solid #e3262e;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
        }

        .brand {
          font-size: 23px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .subtitle {
          font-size: 10px;
          letter-spacing: 2px;
          margin-top: 5px;
          color: #dce5ef;
        }

        .back-button {
          border: 1px solid #ffffff65;
          background: transparent;
          color: white;
          padding: 11px 16px;
          border-radius: 7px;
          cursor: pointer;
          font-weight: 700;
        }

        .content {
          width: min(1100px, 92%);
          margin: 35px auto;
          min-height: 75vh;
        }

        .heading-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 25px;
        }

        .eyebrow {
          color: #e3262e;
          font-weight: 800;
          font-size: 11px;
          letter-spacing: 2px;
          margin: 0 0 8px;
        }

        h1 {
          font-size: 34px;
          margin: 0;
          font-weight: 900;
        }

        .description {
          color: #68778a;
          margin-top: 8px;
        }

        .add-button,
        .save-button {
          background: #e3262e;
          color: white;
          border: none;
          padding: 13px 20px;
          border-radius: 7px;
          font-weight: 800;
          cursor: pointer;
        }

        .flight-form {
          background: white;
          border-radius: 12px;
          padding: 25px;
          margin-bottom: 25px;
          box-shadow: 0 5px 20px #071d3510;
        }

        .flight-form h2 {
          margin-top: 0;
        }

        .form-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 17px;
        }

        label {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 13px;
          font-weight: 700;
        }

        input,
        select {
          width: 100%;
          padding: 12px;
          border: 1px solid #d6deea;
          border-radius: 7px;
          font-size: 14px;
          background: white;
          color: #071d35;
        }

        input:focus,
        select:focus {
          outline: 2px solid #e3262e40;
          border-color: #e3262e;
        }

        .save-button {
          margin-top: 20px;
        }

        .flight-count {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin: 25px 0 13px;
          font-weight: 800;
        }

        .flight-count strong {
          background: #071d35;
          color: white;
          border-radius: 20px;
          padding: 5px 13px;
        }

        .flight-list {
          display: grid;
          gap: 13px;
        }

        .flight-card {
          background: white;
          border-radius: 11px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 17px;
          box-shadow: 0 4px 15px #071d3509;
          border-left: 4px solid #e3262e;
        }

        .plane-icon {
          width: 48px;
          height: 48px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          background: #071d35;
          color: white;
          border-radius: 10px;
          font-size: 23px;
        }

        .flight-info {
          flex: 1;
          min-width: 0;
        }

        .flight-info h2 {
          margin: 0 0 6px;
          font-size: 19px;
        }

        .flight-info p {
          margin: 4px 0;
          color: #526276;
          font-size: 13px;
        }

        .flight-info span {
          display: inline-block;
          margin-top: 5px;
          color: #8491a1;
          font-size: 12px;
        }

        .flight-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 9px;
          flex-wrap: wrap;
        }

        .status {
          padding: 6px 10px;
          border-radius: 20px;
          background: #e9eef5;
          color: #071d35;
          font-size: 11px;
          font-weight: 800;
        }

        .status.active {
          background: #e1f5e9;
          color: #167443;
        }

        .status.completed {
          background: #e5ebf5;
          color: #344d70;
        }

        .status.cancelled {
          background: #fde7e8;
          color: #bd1e27;
        }

        .open-button {
          background: #071d35;
          color: white;
          border: none;
          padding: 10px 14px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 700;
        }

        .delete-button {
          background: white;
          color: #e3262e;
          border: 1px solid #e3262e;
          padding: 9px 12px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 700;
        }

        button:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .empty-state {
          text-align: center;
          background: white;
          padding: 55px 20px;
          border-radius: 12px;
        }

        .empty-icon {
          font-size: 42px;
        }

        .empty-state p {
          color: #718096;
        }

        .error-message {
          background: #fde7e8;
          color: #a71922;
          border: 1px solid #f3b7ba;
          padding: 13px 16px;
          border-radius: 7px;
          margin-bottom: 20px;
          overflow-wrap: anywhere;
        }

        footer {
          text-align: center;
          padding: 20px;
          color: #8793a2;
          font-size: 11px;
          letter-spacing: 1px;
        }

        @media (max-width: 650px) {
          .heading-row {
            align-items: flex-start;
            flex-direction: column;
          }

          .form-grid {
            grid-template-columns: 1fr;
          }

          .flight-card {
            align-items: flex-start;
            flex-wrap: wrap;
          }

          .flight-actions {
            width: 100%;
            justify-content: flex-start;
            padding-left: 65px;
          }

          .flight-info {
            width: calc(100% - 70px);
          }
        }
      `}</style>
    </main>
  );
}
