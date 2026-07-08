import ListaDatosContacto from "./ListaDatosContact";

function ContactoItem({ contacto, onEliminarContacto, onAgregarDato, onEliminarDato }) {
  return (
    <div className="contacto-item">
      <div className="contacto-header">
        <h3>{contacto.nombre} {contacto.apellido}</h3>
        <button onClick={() => onEliminarContacto(contacto.id_contacto)}>
          Eliminar Contacto
        </button>
      </div>

      <ListaDatosContacto
        contacto={contacto}
        onAgregarDato={onAgregarDato}
        onEliminarDato={onEliminarDato}
      />
    </div>
  );
}



export default ContactoItem;

