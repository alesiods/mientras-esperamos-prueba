import React, { useState, useEffect } from "react";
import { db } from "../config/Firebase";
import { collection, addDoc, getDoc, doc } from "firebase/firestore";
import { QRCodeSVG } from "qrcode.react";

const RegistroForm = () => {
  const [formData, setFormData] = useState({ nombre: "", email: "", dni: "" });
  const [qrData, setQrData] = useState(null);

  useEffect(() => {
    // Si hay un ID guardado en localStorage, recuperar datos y generar QR
    const storedId = localStorage.getItem("registroId");
    if (storedId) {
      const fetchData = async () => {
        const docSnap = await getDoc(doc(db, "registroEvento", storedId));
        if (docSnap.exists()) {
          const data = docSnap.data();
          setQrData({ id: storedId, ...data });
        }
      };
      fetchData();
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const docRef = await addDoc(collection(db, "registroEvento"), {
        ...formData,
        timestamp: new Date()
      });

      const newId = docRef.id;

      // Guardar ID en localStorage
      localStorage.setItem("registroId", newId);

      setQrData({ id: newId, ...formData });

      alert("¡Registro exitoso!");

    } catch (error) {
      console.error("Error al registrar:", error);
    }
  };

  return (
    <div>
      {qrData ? (
        <div style={{ textAlign: "center" }}>
          <h2>¡Gracias por registrarte!</h2>
          <p>Este es tu código QR:</p>
          <QRCodeSVG  value={JSON.stringify(qrData)} size={200} />
          <p><strong>Nombre:</strong> {qrData.nombre}</p>
          <p><strong>Email:</strong> {qrData.email}</p>
          <p><strong>DNI:</strong> {qrData.dni}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={{ maxWidth: "400px", margin: "0 auto" }}>
          <h2>Formulario de Registro</h2>
          <input
            type="text"
            id="nombre"
            placeholder="Nombre completo"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
          <br />
          <input
            type="email"
            id="email"
            placeholder="Correo electrónico"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <br />
          <input
            type="text"
            id="dni"
            placeholder="DNI"
            value={formData.dni}
            onChange={handleChange}
            required
          />
          <br />
          <button type="submit">Registrarse</button>
        </form>
      )}
    </div>
  );
};

export default RegistroForm;