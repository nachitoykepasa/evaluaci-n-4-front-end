import { useState } from "react";

function FormularioContacto({ onAgregarContacto }) {
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!nombre.trim() || !apellido.trim()) {
      setError("Nombre y apellido son obligatorios.");
      return;
    }

    onAgregarContacto({ nombre, apellido });
    setNombre("");
    setApellido("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} className="formulario-contacto">
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />
      <input
        type="text"
        placeholder="Apellido"
        value={apellido}
        onChange={(e) => setApellido(e.target.value)}
      />
      <button type="submit">Agregar contacto</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default FormularioContacto;