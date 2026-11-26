// Importamos el hook useState de React para manejar el estado del componente
import { useState } from 'react';

// Definimos el componente funcional encargado de validar los productos detectados por el OCR
function ValidadorPedidoOCR() {
  // Estado inicial con productos de ejemplo simulando la respuesta JSON del motor Gemini Vision + RapidFuzz
  const [productos, setProductos] = useState([
    { id: 1, textoOCR: 'Tornillo drywall 6x1', productoCatalogo: 'Tornillo Drywall 6x1" Caja x100', cantidad: 3, confianza: 'Alto' },
    { id: 2, textoOCR: 'Cable #12 centelsa', productoCatalogo: 'Cable THHN #12 Centelsa x Metro', cantidad: 25, confianza: 'Medio' },
    { id: 3, textoOCR: 'Soldadura 6013 1/8', productoCatalogo: 'Electrodo West Arco 6013 1/8" Kg', cantidad: 2, confianza: 'Bajo' },
  ]);

  // Estado para controlar el mensaje de confirmación al enviar el pedido
  const [confirmado, setConfirmado] = useState(false);

  // Función que actualiza la cantidad de un producto específico cuando el usuario la edita
  const actualizarCantidad = (id, nuevaCantidad) => {
    const valor = Math.max(1, Number(nuevaCantidad) || 1);
    setProductos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, cantidad: valor } : item))
    );
  };

  // Función para eliminar un producto que el OCR haya interpretado por error
  const eliminarProducto = (id) => {
    setProductos((prev) => prev.filter((item) => item.id !== id));
  };

  // Función que devuelve el color del indicador según el nivel de confianza del matcher
  const colorConfianza = (nivel) => {
    if (nivel === 'Alto') return '#10b981';
    if (nivel === 'Medio') return '#f59e0b';
    return '#ef4444';
  };

  // Función que maneja el envío final del pedido validado hacia la API
  const handleConfirmarPedido = (e) => {
    e.preventDefault();
    setConfirmado(true);
  };

  return (
    <div style={estilos.contenedor}>
      <div style={estilos.tarjeta}>
        <h1 style={estilos.titulo}>Autopedidos OCR — Validación de Pedido</h1>
        <p style={estilos.subtitulo}>
          Revisa los productos reconocidos desde la nota manuscrita antes de sincronizar con Alegra.
        </p>

        <form onSubmit={handleConfirmarPedido}>
          {productos.map((item) => (
            <div key={item.id} style={estilos.filaProducto}>
              <div style={{ flex: 1 }}>
                <small style={estilos.textoOcr}>Detectado (OCR): "{item.textoOCR}"</small>
                <div style={estilos.nombreCatalogo}>{item.productoCatalogo}</div>
                <span style={{ ...estilos.badge, backgroundColor: colorConfianza(item.confianza) }}>
                  Confianza: {item.confianza}
                </span>
              </div>

              <div style={estilos.acciones}>
                <input
                  type="number"
                  min="1"
                  value={item.cantidad}
                  onChange={(e) => actualizarCantidad(item.id, e.target.value)}
                  style={estilos.inputCantidad}
                />
                <button
                  type="button"
                  onClick={() => eliminarProducto(item.id)}
                  style={estilos.botonEliminar}
                >
                  Quitar
                </button>
              </div>
            </div>
          ))}

          {productos.length === 0 ? (
            <p style={estilos.vacio}>No hay productos en el pedido.</p>
          ) : (
            <button type="submit" style={estilos.botonConfirmar}>
              Confirmar y Enviar Pedido ({productos.length} ítems)
            </button>
          )}
        </form>

        {confirmado && (
          <div style={estilos.alertaExito}>
            Pedido validado correctamente y listo para envío a la API de Alegra.
          </div>
        )}
      </div>
    </div>
  );
}

// Estilos en línea para garantizar el renderizado en modo oscuro con tarjetas y acentos verdes
const estilos = {
  contenedor: { minHeight: '100vh', backgroundColor: '#0f172a', color: '#f8fafc', padding: '2rem', fontFamily: 'sans-serif' },
  tarjeta: { maxWidth: '720px', margin: '0 auto', backgroundColor: '#1e293b', borderRadius: '14px', padding: '1.75rem', border: '1px solid #334155' },
  titulo: { margin: '0 0 0.5rem', fontSize: '1.5rem', color: '#10b981' },
  subtitulo: { margin: '0 0 1.5rem', color: '#94a3b8', fontSize: '0.95rem' },
  filaProducto: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', backgroundColor: '#0f172a', padding: '1rem', borderRadius: '10px', marginBottom: '0.75rem', border: '1px solid #334155' },
  textoOcr: { color: '#94a3b8', display: 'block', marginBottom: '0.25rem' },
  nombreCatalogo: { fontWeight: '600', marginBottom: '0.4rem' },
  badge: { fontSize: '0.75rem', fontWeight: '700', padding: '0.2rem 0.55rem', borderRadius: '999px', color: '#0f172a' },
  acciones: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
  inputCantidad: { width: '65px', padding: '0.4rem', borderRadius: '8px', border: '1px solid #475569', backgroundColor: '#1e293b', color: '#f8fafc', textAlign: 'center' },
  botonEliminar: { padding: '0.45rem 0.75rem', borderRadius: '8px', border: '1px solid #ef4444', backgroundColor: 'transparent', color: '#ef4444', cursor: 'pointer' },
  botonConfirmar: { width: '100%', marginTop: '1rem', padding: '0.85rem', borderRadius: '10px', border: 'none', backgroundColor: '#10b981', color: '#0f172a', fontWeight: '700', fontSize: '1rem', cursor: 'pointer' },
  alertaExito: { marginTop: '1rem', padding: '0.9rem', borderRadius: '10px', backgroundColor: '#064e3b', border: '1px solid #10b981', color: '#d1fae5' },
  vacio: { textAlign: 'center', color: '#94a3b8' },
};

export default ValidadorPedidoOCR;