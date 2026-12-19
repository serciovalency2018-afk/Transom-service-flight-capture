
"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "../../lib/supabase";

type Flight = {
  id: string;
  airline: string | null;
  flight_number: string;
  flight_registration: string | null;
  aircraft_type: string | null;
  aircraft: string | null;
  route: string | null;
  flight_category: string | null;
  flight_date: string | null;
  status: string | null;
};

type Profile = {
  id: string;
  full_name: string | null;
  role: string | null;
  department: string | null;
};

const airlineOptions = [
  "Air Tanzania",
  "Flightlink",
  "flydubai",
  "Oman Air",
];

const aircraftSuggestions: Record<string, string[]> = {
  "Air Tanzania": [
    "Airbus A220-300",
    "Boeing 787-8",
    "Boeing 737 MAX 9",
    "De Havilland Canada Dash 8 Q400",
    "Other",
  ],
  Flightlink: [
    "ATR 72",
    "De Havilland Canada Dash 8",
    "Beechcraft 1900",
    "Cessna 208 Caravan",
    "Other",
  ],
  flydubai: [
    "Boeing 737-800",
    "Boeing 737 MAX 8",
    "Boeing 737 MAX 9",
    "Other",
  ],
  "Oman Air": [
    "Boeing 737-800",
    "Boeing 737-900ER",
    "Boeing 737 MAX 8",
    "Boeing 787-9",
    "Other",
  ],
};

function FlightsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const department = searchParams.get("department") || "";

  const [profile, setProfile] = useState<Profile | null>(null);
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [airline, setAirline] = useState("Air Tanzania");
  const [flightNumber, setFlightNumber] = useState("");
  const [registration, setRegistration] = useState("");
  const [aircraftType, setAircraftType] = useState("");
  const [route, setRoute] = useState("");
  const [flightCategory, setFlightCategory] = useState("International");
  const [flightDate, setFlightDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [status, setStatus] = useState("Scheduled");

  const normalizedDepartment = (profile?.department || "")
    .toLowerCase()
    .replace(/\s+/g, "_");

  const normalizedRole = (profile?.role || "")
    .toLowerCase()
    .replace(/\s+/g, "_");

  const canManageFlights =
    ["load_control_ops", "load_control"].includes(normalizedDepartment) ||
    normalizedRole === "load_control";

  useEffect(() => {
    loadPage();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadPage() {
    setLoading(true);
    setError("");

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      router.push("/");
      return;
    }

    const { data: profileData, error: profileError } = await supabase
      .from("profiles")
      .select("id, full_name, role, department")
      .eq("id", user.id)
      .single();

    if (profileError) {
      setError(
        "Imeshindikana kupata taarifa za mtumiaji: " +
          profileError.message
      );
      setLoading(false);
      return;
    }

    setProfile(profileData);

    const { data: flightData, error: flightError } = await supabase
      .from("flights")
      .select(
        "id, airline, flight_number, flight_registration, aircraft_type, aircraft, route, flight_category, flight_date, status"
      )
      .order("flight_date", { ascending: false });

    if (flightError) {
      setError("Imeshindikana kupakia flights: " + flightError.message);
    } else {
      setFlights(flightData || []);
    }

    setLoading(false);
  }

  function resetForm() {
    setAirline("Air Tanzania");
    setFlightNumber("");
    setRegistration("");
    setAircraftType("");
    setRoute("");
    setFlightCategory("International");
    setFlightDate(new Date().toISOString().slice(0, 10));
    setStatus("Scheduled");
    setError("");
  }

  async function addFlight(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!canManageFlights) {
      setError("Huna ruhusa ya kuongeza flight.");
      return;
    }

    if (
      !airline ||
      !flightNumber.trim() ||
      !registration.trim() ||
      !aircraftType.trim() ||
      !route.trim() ||
      !flightDate
    ) {
      setError("Tafadhali jaza taarifa zote zinazohitajika.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    const { data, error: insertError } = await supabase
      .from("flights")
      .insert({
        airline,
        flight_number: flightNumber.trim().toUpperCase(),
        flight_registration: registration.trim().toUpperCase(),
        aircraft_type: aircraftType.trim(),
        aircraft: registration.trim().toUpperCase(),
        route: route.trim().toUpperCase(),
        flight_category: flightCategory,
        flight_date: flightDate,
        status,
      })
      .select(
        "id, airline, flight_number, flight_registration, aircraft_type, aircraft, route, flight_category, flight_date, status"
      )
      .single();

    if (insertError) {
      setError("Flight haijaongezwa: " + insertError.message);
      setSaving(false);
      return;
    }

    setFlights((current) => [data, ...current]);
    setSuccess("Flight imeongezwa kikamilifu.");
    resetForm();
    setShowForm(false);
    setSaving(false);
  }

  async function deleteFlight(id: string) {
    if (!canManageFlights) {
      setError("Huna ruhusa ya kuondoa flight.");
      return;
    }

    const confirmed = window.confirm(
      "Una uhakika unataka kuondoa flight hii?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    const { error: deleteError } = await supabase
      .from("flights")
      .delete()
      .eq("id", id);

    if (deleteError) {
      setError("Flight haijaondolewa: " + deleteError.message);
      return;
    }

    setFlights((current) =>
      current.filter((flight) => flight.id !== id)
    );

    setSuccess("Flight imeondolewa.");
  }

  function openFlight(id: string) {
    router.push(
      `/flight/${id}?department=${encodeURIComponent(department)}`
    );
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px",
    borderRadius: "7px",
    border: "1px solid #cbd5e1",
    background: "#fff",
    color: "#071d35",
    fontSize: "14px",
    outline: "none",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    color: "#071d35",
    fontWeight: 700,
    fontSize: "13px",
    marginBottom: "7px",
  };

  if (loading) {
    return (
      <main style={pageStyle}>
        <p
          style={{
            color: "white",
            textAlign: "center",
            padding: 40,
          }}
        >
          Loading flights...
        </p>
      </main>
    );
  }

  return (
    <main style={pageStyle}>
      <header style={headerStyle}>
        <div>
          <h1 style={{ margin: 0, fontSize: 23 }}>
            FLIGHT OPERATIONS
          </h1>
          <p
            style={{
              margin: "6px 0 0",
              color: "#dbeafe",
              fontSize: 13,
            }}
          >
            TRANSOM FLIGHT SERVICE CAPTURE
          </p>
        </div>

        <button
          onClick={() => router.push("/depertment")}
          style={backButtonStyle}
        >
          Back
        </button>
      </header>

      <section style={contentStyle}>
        <div style={topRowStyle}>
          <div>
            <h2 style={{ margin: 0, color: "#071d35" }}>
              Flights
            </h2>
            <p
              style={{
                color: "#64748b",
                margin: "5px 0 0",
                fontSize: 13,
              }}
            >
              Department: {department || "Not specified"}
            </p>
          </div>

          {canManageFlights && (
            <button
              onClick={() => {
                setShowForm(!showForm);
                setError("");
                setSuccess("");
              }}
              style={addButtonStyle}
            >
              {showForm ? "CLOSE FORM" : "+ ADD FLIGHT"}
            </button>
          )}
        </div>

        {error && <div style={errorStyle}>{error}</div>}
        {success && <div style={successStyle}>{success}</div>}

        {showForm && canManageFlights && (
          <form onSubmit={addFlight} style={formStyle}>
            <h3 style={{ margin: "0 0 18px", color: "#071d35" }}>
              Add New Flight
            </h3>

            <div style={formGridStyle}>
              <div>
                <label style={labelStyle}>Airline *</label>
                <select
                  value={airline}
                  onChange={(e) => {
                    setAirline(e.target.value);
                    setAircraftType("");
                    setRegistration("");
                  }}
                  style={inputStyle}
                  required
                >
                  {airlineOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Flight Number *</label>
                <input
                  value={flightNumber}
                  onChange={(e) => setFlightNumber(e.target.value)}
                  placeholder="Example: TC 101"
                  style={inputStyle}
                  required
                />
              </div>

              <div>
                <label style={labelStyle}>
                  Flight Registration *
                </label>
                <input
                  value={registration}
                  onChange={(e) => setRegistration(e.target.value)}
                  placeholder="Enter aircraft registration"
                  style={inputStyle}
                  required
                />
              </div>

              <div>
                <label style={labelStyle}>Aircraft Type *</label>
                <input
                  list="aircraft-types"
                  value={aircraftType}
                  onChange={(e) => setAircraftType(e.target.value)}
                  placeholder="Select suggestion or type manually"
                  style={inputStyle}
                  required
                />
                <datalist id="aircraft-types">
                  {(aircraftSuggestions[airline] || []).map((item) => (
                    <option key={item} value={item} />
                  ))}
                </datalist>
              </div>

              <div>
                <label style={labelStyle}>Flight Route *</label>
                <input
                  value={route}
                  onChange={(e) => setRoute(e.target.value)}
                  placeholder="Example: DAR - JRO - DAR"
                  style={inputStyle}
                  required
                />
              </div>

              <div>
                <label style={labelStyle}>Flight Category *</label>
                <select
                  value={flightCategory}
                  onChange={(e) => setFlightCategory(e.target.value)}
                  style={inputStyle}
                  required
                >
                  <option value="International">International</option>
                  <option value="Domestic">Domestic</option>
                  <option value="Regional">Regional</option>
                </select>
              </div>

              <div>
                <label style={labelStyle}>Flight Date *</label>
                <input
                  type="date"
                  value={flightDate}
                  onChange={(e) => setFlightDate(e.target.value)}
                  style={inputStyle}
                  required
                />
              </div>

              <div>
                <label style={labelStyle}>Status *</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  style={inputStyle}
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="Active">Active</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: 10,
                marginTop: 20,
                flexWrap: "wrap",
              }}
            >
              <button
                type="submit"
                disabled={saving}
                style={addButtonStyle}
              >
                {saving ? "SAVING..." : "SAVE FLIGHT"}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  resetForm();
                }}
                style={cancelButtonStyle}
              >
                CANCEL
              </button>
            </div>
          </form>
        )}

        <div style={listHeaderStyle}>
          <h3 style={{ margin: 0, color: "#071d35" }}>
            Flight List
          </h3>
          <span style={{ color: "#64748b", fontSize: 13 }}>
            Total: {flights.length}
          </span>
        </div>

        {flights.length === 0 ? (
          <div style={emptyStyle}>No flights available.</div>
        ) : (
          <div style={{ display: "grid", gap: 13 }}>
            {flights.map((flight) => (
              <article key={flight.id} style={flightCardStyle}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={flightTitleStyle}>
                    {flight.flight_number}
                  </div>

                  <div style={flightInfoStyle}>
                    <strong>Airline:</strong>{" "}
                    {flight.airline || "Not specified"}
                  </div>

                  <div style={flightInfoStyle}>
                    <strong>Registration:</strong>{" "}
                    {flight.flight_registration || flight.aircraft || "—"}
                  </div>

                  <div style={flightInfoStyle}>
                    <strong>Aircraft:</strong>{" "}
                    {flight.aircraft_type || "—"}
                  </div>

                  <div style={flightInfoStyle}>
                    <strong>Route:</strong> {flight.route || "—"}
                  </div>

                  <div style={flightInfoStyle}>
                    <strong>Category:</strong>{" "}
                    {flight.flight_category || "—"}
                  </div>

                  <div style={flightInfoStyle}>
                    <strong>Date:</strong> {flight.flight_date || "—"}
                  </div>

                  <div style={flightInfoStyle}>
                    <strong>Status:</strong> {flight.status || "—"}
                  </div>
                </div>

                <div style={actionStyle}>
                  <button
                    onClick={() => openFlight(flight.id)}
                    style={openButtonStyle}
                  >
                    OPEN
                  </button>

                  {canManageFlights && (
                    <button
                      onClick={() => deleteFlight(flight.id)}
                      style={deleteButtonStyle}
                    >
                      DELETE
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default function FlightsPage() {
  return (
    <Suspense
      fallback={
        <main
          style={{
            minHeight: "100vh",
            background: "#071d35",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          Loading Flights...
        </main>
      }
    >
      <FlightsContent />
    </Suspense>
  );
}

const pageStyle: React.CSSProperties = {
  minHeight: "100vh",
  width: "100%",
  margin: 0,
  padding: 0,
  background: "#071d35",
  fontFamily: "Arial, sans-serif",
};

const headerStyle: React.CSSProperties = {
  background: "#071d35",
  color: "white",
  borderBottom: "4px solid #e3262e",
  padding: "20px 5%",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 15,
};

const contentStyle: React.CSSProperties = {
  width: "min(1100px, 94%)",
  margin: "25px auto",
  background: "#f8fafc",
  borderRadius: 12,
  padding: "22px",
  minHeight: "70vh",
};

const topRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 15,
  flexWrap: "wrap",
  marginBottom: 22,
};

const addButtonStyle: React.CSSProperties = {
  background: "#e3262e",
  color: "white",
  border: "none",
  borderRadius: 7,
  padding: "12px 18px",
  fontWeight: 700,
  cursor: "pointer",
};

const backButtonStyle: React.CSSProperties = {
  background: "transparent",
  color: "white",
  border: "1px solid white",
  borderRadius: 6,
  padding: "9px 15px",
  cursor: "pointer",
};

const formStyle: React.CSSProperties = {
  background: "white",
  border: "1px solid #e2e8f0",
  borderTop: "4px solid #e3262e",
  borderRadius: 9,
  padding: 20,
  marginBottom: 25,
};

const formGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: 17,
};

const cancelButtonStyle: React.CSSProperties = {
  background: "#64748b",
  color: "white",
  border: "none",
  borderRadius: 7,
  padding: "12px 18px",
  cursor: "pointer",
};

const listHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid #e2e8f0",
  paddingBottom: 12,
  marginBottom: 15,
};

const flightCardStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 15,
  flexWrap: "wrap",
  background: "white",
  border: "1px solid #e2e8f0",
  borderLeft: "4px solid #e3262e",
  borderRadius: 8,
  padding: 16,
};

const flightTitleStyle: React.CSSProperties = {
  color: "#071d35",
  fontWeight: 800,
  fontSize: 19,
  marginBottom: 9,
};

const flightInfoStyle: React.CSSProperties = {
  color: "#334155",
  fontSize: 13,
  marginTop: 5,
  overflowWrap: "anywhere",
};

const actionStyle: React.CSSProperties = {
  display: "flex",
  gap: 8,
  flexWrap: "wrap",
};

const openButtonStyle: React.CSSProperties = {
  background: "#071d35",
  color: "white",
  border: "none",
  borderRadius: 6,
  padding: "10px 15px",
  cursor: "pointer",
  fontWeight: 700,
};

const deleteButtonStyle: React.CSSProperties = {
  background: "#e3262e",
  color: "white",
  border: "none",
  borderRadius: 6,
  padding: "10px 15px",
  cursor: "pointer",
  fontWeight: 700,
};

const emptyStyle: React.CSSProperties = {
  textAlign: "center",
  padding: 35,
  background: "white",
  borderRadius: 8,
  color: "#64748b",
};

const errorStyle: React.CSSProperties = {
  background: "#fee2e2",
  color: "#991b1b",
  border: "1px solid #fecaca",
  padding: 12,
  borderRadius: 7,
  marginBottom: 15,
  fontSize: 13,
};

const successStyle: React.CSSProperties = {
  background: "#dcfce7",
  color: "#166534",
  border: "1px solid #bbf7d0",
  padding: 12,
  borderRadius: 7,
  marginBottom: 15,
  fontSize: 13,
};
