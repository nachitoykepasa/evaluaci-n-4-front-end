import ContactoItem from "./ContactoItem";

function ListaContactos({ contactos, onEliminarContacto, onAgregarDato, onEliminarDato }) {
  if (contactos.length === 0) {
    return <p>No hay contactos aún. ¡Agrega uno!</p>;
  }

  return (
    <div className="lista-contactos">
      {contactos.map((contacto) => (
        <ContactoItem
          key={contacto.id_contacto}
          contacto={contacto}
          onEliminarContacto={onEliminarContacto}
          onAgregarDato={onAgregarDato}
          onEliminarDato={onEliminarDato}
        />
      ))}
    </div>
  );
}

export default ListaContactos;