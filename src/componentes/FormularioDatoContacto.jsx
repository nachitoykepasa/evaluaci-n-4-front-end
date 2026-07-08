import { useState } from "react";

function FormularioDatoContacto({ onAgregarDato }) {
  const [tipo, setTipo] = useState("Personal");
  const [valor, setValor] = useState("");
  const [campo, setCampo] = useState("correo");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault(); // evita que la página se recargue

    if (!valor.trim()) {
      setError("Debes ingresar un valor.");
      return;
    }

    const nuevoDato = {
      tipo,
      correo: campo === "correo" ? valor : null,
      telefono: campo === "telefono" ? valor : null,
      direccion: campo === "direccion" ? valor : null,
    };

    onAgregarDato(nuevoDato); // acá se llama la función que viene de App.jsx
    setValor("");
    setError("");
  }

  return (
    <form onSubmit={handleSubmit} className="formulario-dato">
      <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
        <option value="Personal">Personal</option>
        <option value="Trabajo">Trabajo</option>
        <option value="Casa">Casa</option>
      </select>

      <select value={campo} onChange={(e) => setCampo(e.target.value)}>
        <option value="correo">Correo</option>
        <option value="telefono">Teléfono</option>
        <option value="direccion">Dirección</option>
      </select>

      <input
        type="text"
        placeholder="Valor"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
      />

      <button type="submit">Agregar dato</button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default FormularioDatoContacto;