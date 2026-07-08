import { useState, useEffect } from "react";
import "./App.css";
import { supabase } from "./supabaseClient";
import ListaContactos from "./componentes/ListaContact";
import FormularioContacto from "./componentes/FormularioContact";

function App() {
  const [contacto, setContacto] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  // Cargar contactos y sus datos al iniciar la app
  useEffect(() => {
    cargarContactos();
  }, []);

  async function cargarContactos() {
    setCargando(true);
    const { data, error } = await supabase
      .from("contacto")
      .select("*, dato_contacto(*)");

    if (error) {
      setError("Error al cargar contactos: " + error.message);
    } else {
      // Renombramos dato_contacto -> datos para que calce con tus componentes
      const contactosConDatos = data.map((c) => ({
        ...c,
        datos: c.dato_contacto || [],
      }));
      setContacto(contactosConDatos);
      setError("");
    }
    setCargando(false);
  }

  async function agregarContacto({ nombre, apellido }) {
    const { data, error } = await supabase
      .from("contacto")
      .insert([{ nombre, apellido }])
      .select();

    if (error) {
      setError("Error al agregar contacto: " + error.message);
      return;
    }
    setContacto([...contacto, { ...data[0], datos: [] }]);
  }

  async function eliminarContacto(id_contacto) {
    const { error } = await supabase
      .from("contacto")
      .delete()
      .eq("id_contacto", id_contacto);

    if (error) {
      setError("Error al eliminar contacto: " + error.message);
      return;
    }
    setContacto(contacto.filter((c) => c.id_contacto !== id_contacto));
  }

  async function agregarDato(id_contacto, nuevoDato) {
    const { data, error } = await supabase
      .from("dato_contacto")
      .insert([{ id_contacto, ...nuevoDato }])
      .select();

    if (error) {
      setError("Error al agregar dato: " + error.message);
      return;
    }

    setContacto(
      contacto.map((c) =>
        c.id_contacto === id_contacto
          ? { ...c, datos: [...(c.datos || []), data[0]] }
          : c
      )
    );
  }

  async function eliminarDato(id_contacto, id_dato_contacto) {
    const { error } = await supabase
      .from("dato_contacto")
      .delete()
      .eq("id_dato_contacto", id_dato_contacto);

    if (error) {
      setError("Error al eliminar dato: " + error.message);
      return;
    }

    setContacto(
      contacto.map((c) =>
        c.id_contacto === id_contacto
          ? { ...c, datos: c.datos.filter((d) => d.id_dato_contacto !== id_dato_contacto) }
          : c
      )
    );
  }

  return (
    <div className="App">
      <h1>Agenda de Contactos</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <FormularioContacto onAgregarContacto={agregarContacto} />

      {cargando ? (
        <p>Cargando contactos...</p>
      ) : (
        <ListaContactos
          contactos={contacto}
          onEliminarContacto={eliminarContacto}
          onAgregarDato={agregarDato}
          onEliminarDato={eliminarDato}
        />
      )}
    </div>
  );
}

export default App;