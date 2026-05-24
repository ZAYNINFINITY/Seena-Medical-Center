import React, { useState, useEffect } from "react";
import {
  fetchSpecialties,
  fetchDoctors,
  fetchServices,
  bookAppointment,
} from "./api";

function App() {
  const [section, setSection] = useState("home");
  const [specialties, setSpecialties] = useState({ medical: [], surgery: [] });
  const [doctors, setDoctors] = useState([]);
  const [services, setServices] = useState([]);
  const [appointmentMessage, setAppointmentMessage] = useState("");

  useEffect(() => {
    if (section === "specialties") {
      fetchSpecialties()
        .then((res) => setSpecialties(res.data))
        .catch(() => setSpecialties({ medical: [], surgery: [] }));
    } else if (section === "doctors") {
      fetchDoctors()
        .then((res) => setDoctors(res.data))
        .catch(() => setDoctors([]));
    } else if (section === "services") {
      fetchServices()
        .then((res) => setServices(res.data))
        .catch(() => setServices([]));
    }
  }, [section]);

  const handleAppointmentSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const appointmentData = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      date: form.date.value,
      doctor: form.doctor.value,
    };
    bookAppointment(appointmentData)
      .then(() => {
        setAppointmentMessage("Appointment booked successfully!");
        form.reset();
      })
      .catch(() => {
        setAppointmentMessage("Failed to book appointment. Please try again.");
      });
  };

  return (
    <div>
      <header
        style={{
          background: "rgba(255,255,255,0.15)",
          padding: "1rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1
          style={{
            color: "#e0f2f1",
            display: "flex",
            alignItems: "center",
            gap: "1rem",
          }}
        >
          <img
            src="assets/logo.jpg"
            alt="Seena Medical Center Logo"
            style={{
              height: "60px",
              borderRadius: "6px",
              background: "white",
              padding: "6px",
            }}
          />
          Seena Medical Center
        </h1>
        <nav>
          <button
            onClick={() => setSection("home")}
            style={{ margin: "0 0.5rem" }}
          >
            Home
          </button>
          <button
            onClick={() => setSection("specialties")}
            style={{ margin: "0 0.5rem" }}
          >
            Specialties
          </button>
          <button
            onClick={() => setSection("doctors")}
            style={{ margin: "0 0.5rem" }}
          >
            Doctors
          </button>
          <button
            onClick={() => setSection("services")}
            style={{ margin: "0 0.5rem" }}
          >
            Services
          </button>
        </nav>
      </header>

      <main style={{ padding: "2rem", maxWidth: "900px", margin: "0 auto" }}>
        {section === "home" && (
          <section>
            <h2>Welcome to Seena Medical Center</h2>
            <p>
              Your health is our priority. We provide quality medical and
              surgical care.
            </p>
          </section>
        )}

        {section === "specialties" && (
          <section>
            <h2>Specialties</h2>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {["medical", "surgery"].map((category) => (
                <div
                  key={category}
                  style={{
                    background: "rgba(0,0,0,0.4)",
                    padding: "1rem",
                    borderRadius: "8px",
                    width: "45%",
                    minWidth: "250px",
                    textAlign: "center",
                    boxShadow: "0 0 8px rgba(0,0,0,0.6)",
                  }}
                >
                  <h3>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                  </h3>
                  {specialties[category] && specialties[category].length > 0 ? (
                    <ul>
                      {specialties[category].map((spec) => (
                        <li key={spec._id || spec.id || spec.name}>
                          {spec.name}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No specialties added yet.</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {section === "doctors" && (
          <section>
            <h2>Doctors</h2>
            {doctors.length > 0 ? (
              doctors.map((doctor) => (
                <div
                  key={doctor._id}
                  style={{
                    background: "rgba(0,0,0,0.4)",
                    padding: "1rem",
                    borderRadius: "8px",
                    marginBottom: "1rem",
                    boxShadow: "0 0 8px rgba(0,0,0,0.6)",
                  }}
                >
                  <h3>{doctor.name}</h3>
                  <p style={{ fontStyle: "italic" }}>{doctor.qualifications}</p>
                  <p style={{ fontWeight: "600" }}>{doctor.title}</p>
                  {doctor.experience && <p>{doctor.experience}</p>}
                  {doctor.location && <p>{doctor.location}</p>}
                  <p>
                    <strong>Timings:</strong> {doctor.timings}
                  </p>
                  {doctor.specialties && (
                    <>
                      <p style={{ fontWeight: "600" }}>Specialties:</p>
                      <ul>
                        {doctor.specialties.map((spec, i) => (
                          <li key={i}>{spec}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {doctor.services && (
                    <>
                      <p style={{ fontWeight: "600" }}>Services:</p>
                      <ul>
                        {doctor.services.map((serv, i) => (
                          <li key={i}>{serv}</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              ))
            ) : (
              <p>No doctors added yet.</p>
            )}
          </section>
        )}

        {section === "services" && (
          <section>
            <h2>Services</h2>
            {services.length > 0 ? (
              services.map((service) => (
                <div
                  key={service._id}
                  style={{
                    background: "rgba(0,0,0,0.4)",
                    padding: "1rem",
                    borderRadius: "8px",
                    marginBottom: "1rem",
                    boxShadow: "0 0 8px rgba(0,0,0,0.6)",
                  }}
                >
                  {service.name}
                </div>
              ))
            ) : (
              <p>No services added yet.</p>
            )}
          </section>
        )}

        <section style={{ marginTop: "2rem" }}>
          <h2>Book an Appointment</h2>
          <form onSubmit={handleAppointmentSubmit}>
            <label>
              Name:
              <br />
              <input type="text" name="name" required />
            </label>
            <br />
            <label>
              Email:
              <br />
              <input type="email" name="email" required />
            </label>
            <br />
            <label>
              Phone:
              <br />
              <input type="tel" name="phone" required />
            </label>
            <br />
            <label>
              Preferred Date:
              <br />
              <input type="date" name="date" required />
            </label>
            <br />
            <label>
              Doctor:
              <br />
              <select name="doctor" required>
                <option value="">Select a doctor</option>
                {doctors.map((doc) => (
                  <option key={doc._id} value={doc.name}>
                    {doc.name}
                  </option>
                ))}
              </select>
            </label>
            <br />
            <br />
            <button type="submit">Submit</button>
          </form>
          {appointmentMessage && (
            <p style={{ marginTop: "1rem", color: "#b2dfdb" }}>
              {appointmentMessage}
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
