import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
} from "firebase/firestore";

import { db } from "./firebase";

export async function fetchSpecialties() {
  // Firestore: specialties { category, name }
  const snap = await getDocs(collection(db, "specialties"));
  const grouped = {};
  snap.forEach((doc) => {
    const data = doc.data() || {};
    const category = data.category || "other";
    if (!grouped[category]) grouped[category] = [];
    grouped[category].push({ id: doc.id, ...data });
  });
  return { data: grouped };
}

export async function fetchDoctors() {
  // Firestore: doctors { name, qualifications, title, experience, timings, specialties[], services[], location }
  const snap = await getDocs(collection(db, "doctors"));
  const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  return { data: docs };
}

export async function fetchServices() {
  // Firestore: services { name }
  const snap = await getDocs(collection(db, "services"));
  const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
  return { data: docs };
}

export async function bookAppointment(appointmentData) {
  // Firestore: appointments { name, email, phone, date, doctor, createdAt }
  const payload = {
    ...appointmentData,
    createdAt: new Date().toISOString(),
    // Keep date as raw yyyy-mm-dd from <input type="date">.
  };

  await addDoc(collection(db, "appointments"), payload);
  return { data: { message: "Appointment booked successfully" } };
}
