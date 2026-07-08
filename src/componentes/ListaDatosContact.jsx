import FormularioDatoContacto from "./FormularioDatoContacto";

function ListaDatosContacto({ contacto, onAgregarDato, onEliminarDato }) {
  const datos = contacto.datos || [];

  return (
    <div className="lista-datos">
      {datos.length === 0 && <p>Sin datos de contacto.</p>}

      <ul>
        {datos.map((dato) => (
          <li key={dato.id_dato_contacto}>
            <strong>{dato.tipo}:</strong>{" "}
            {dato.correo || dato.telefono || dato.direccion}
            <button onClick={() => onEliminarDato(contacto.id_contacto, dato.id_dato_contacto)}>
              Quitar
            </button>
          </li>
        ))}
      </ul>

      <FormularioDatoContacto
        onAgregarDato={(dato) => onAgregarDato(contacto.id_contacto, dato)}
      />
    </div>
  );
}

export default ListaDatosContacto;