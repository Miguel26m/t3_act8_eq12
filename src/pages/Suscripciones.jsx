import { useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import Modal from '../components/Modal';
import '../styles/Suscripciones.css';

function Suscripciones() {
  const {
    productos,
    categorias,
    cargando,
    error,
    querySearch,
    queryCategoria,
    queryPage,
    queryLimit,
    totalPaginas,
    manejarFiltros,
    cambiarPagina,
    agregarProducto,
    editarProducto,
    eliminarProducto
  } = useProducts();

  const [modalAbierto, setModalAbierto] = useState(false);
  const [tipoAccion, setTipoAccion] = useState(''); // 'agregar', 'editar', 'eliminar'
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);

  const [formTitulo, setFormTitulo] = useState('');
  const [formPrecio, setFormPrecio] = useState('');
  const [formCategoria, setFormCategoria] = useState('');

  const iniciarAgregar = () => {
    setTipoAccion('agregar');
    setFormTitulo('');
    setFormPrecio('');
    setFormCategoria(categorias[0] || '');
    setModalAbierto(true);
  };

  const iniciarEditar = (producto) => {
    setProductoSeleccionado(producto);
    setTipoAccion('editar');
    setFormTitulo(producto.title);
    setFormPrecio(producto.price);
    setFormCategoria(producto.category);
    setModalAbierto(true);
  };

  const iniciarEliminar = (producto) => {
    setProductoSeleccionado(producto);
    setTipoAccion('eliminar');
    setModalAbierto(true);
  };

  const procesarSubmit = async (e) => {
    e.preventDefault();

    if (tipoAccion === 'agregar') {
      const exito = await agregarProducto({
        title: formTitulo,
        price: parseFloat(formPrecio),
        category: formCategoria,
        thumbnail: 'https://via.placeholder.com/150/00e6b8/12141c?text=Nuevo'
      });
      if (exito) setModalAbierto(false);
    } 
    
    else if (tipoAccion === 'editar') {
      const exito = await editarProducto(productoSeleccionado.id, {
        title: formTitulo,
        price: parseFloat(formPrecio),
        category: formCategoria
      });
      if (exito) setModalAbierto(false);
    }
  };

  const procesarEliminar = async () => {
    const exito = await eliminarProducto(productoSeleccionado.id);
    if (exito) setModalAbierto(false);
  };

  return (
    <div className="suscripciones-container">
      <div className="table-controls-bar">
        <input
          type="text"
          placeholder="Buscar licencia o producto..."
          className="filter-input"
          value={querySearch}
          onChange={(e) => manejarFiltros({ search: e.target.value, categoria: '' })}
        />

        <select
          className="filter-select"
          value={queryCategoria}
          onChange={(e) => manejarFiltros({ categoria: e.target.value, search: '' })}
        >
          <option value="">Todas las categorías</option>
          {categorias.map((cat) => (
            <option key={cat} value={cat}>
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </option>
          ))}
        </select>

        <button className="add-record-btn" onClick={iniciarAgregar}>
          + Agregar Nuevo
        </button>
      </div>

      {cargando && <div className="table-message loading">Cargando registros desde DummyJSON...</div>}
      {error && <div className="table-message error">{error}</div>}

      {!cargando && !error && (
        <>
          <div className="table-container-responsive">
            <table className="custom-table">
              <thead>
                <tr className="th-row">
                  <th className="th-cell">Miniatura</th>
                  <th className="th-cell">Nombre del Producto</th>
                  <th className="th-cell">Categoría</th>
                  <th className="th-cell">Costo / Precio</th>
                  <th className="th-cell acciones-header">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.length > 0 ? (
                  productos.map((item) => (
                    <tr key={item.id} className="tr-row">
                      <td className="td-cell">
                        <img src={item.thumbnail} alt={item.title} className="table-thumb" />
                      </td>
                      <td className="td-cell font-bold">{item.title}</td>
                      <td className="td-cell text-muted">{item.category}</td>
                      <td className="td-cell price-accent">${item.price} USD</td>
                      <td className="td-cell">
                        <div className="action-buttons-group">
                          <button className="action-btn edit" onClick={() => iniciarEditar(item)}>Editar</button>
                          <button className="action-btn delete" onClick={() => iniciarEliminar(item)}>Eliminar</button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="td-cell text-center">
                      No se encontraron registros que coincidan con la consulta.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="table-pagination-bar">
            <div className="limit-selector-group">
              <span>Mostrar:</span>
              <select
                className="select-mini"
                value={queryLimit}
                onChange={(e) => manejarFiltros({ limit: e.target.value })}
              >
                <option value="10">10</option>
                <option value="20">20</option>
                <option value="40">40</option>
                <option value="50">50</option>
              </select>
              <span>registros por página</span>
            </div>

            <div className="page-navigation-group">
              <button
                className={`pagination-btn ${queryPage <= 1 ? 'disabled' : ''}`}
                disabled={queryPage <= 1}
                onClick={() => cambiarPagina(queryPage - 1)}
              >
                Anterior
              </button>
              <span className="page-indicator">
                Página <strong>{queryPage}</strong> de {totalPaginas || 1}
              </span>
              <button
                className={`pagination-btn ${queryPage >= totalPaginas || productos.length === 0 ? 'disabled' : ''}`}
                disabled={queryPage >= totalPaginas || productos.length === 0}
                onClick={() => cambiarPagina(queryPage + 1)}
              >
                Siguiente
              </button>
            </div>
          </div>
        </>
      )}

      <Modal
        isOpen={modalAbierto && (tipoAccion === 'agregar' || tipoAccion === 'editar')}
        onClose={() => setModalAbierto(false)}
        title={tipoAccion === 'agregar' ? 'Agregar Nueva Licencia' : 'Editar Detalles de Licencia'}
      >
        <form onSubmit={procesarSubmit} className="crud-form">
          <div className="form-group">
            <label>Nombre del Producto:</label>
            <input
              type="text"
              required
              value={formTitulo}
              onChange={(e) => setFormTitulo(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Precio / Costo (USD):</label>
            <input
              type="number"
              step="0.01"
              required
              value={formPrecio}
              onChange={(e) => setFormPrecio(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Categoría:</label>
            <select value={formCategoria} onChange={(e) => setFormCategoria(e.target.value)}>
              {categorias.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="form-actions">
            <button type="button" className="btn-cancelar" onClick={() => setModalAbierto(false)}>Cancelar</button>
            <button type="submit" className="btn-guardar">Guardar Registro</button>
          </div>
        </form>
      </Modal>

      <Modal
        isOpen={modalAbierto && tipoAccion === 'eliminar'}
        onClose={() => setModalAbierto(false)}
        title="Confirmar Eliminación"
      >
        <div className="delete-confirm-box">
          <p>¿Estás seguro de que deseas eliminar este elemento de tu catálogo financiero?</p>
          <p className="delete-target-name"><strong>{productoSeleccionado?.title}</strong></p>
          <div className="form-actions">
            <button className="btn-cancelar" onClick={() => setModalAbierto(false)}>Cancelar</button>
            <button className="btn-eliminar-confirm" onClick={procesarEliminar}>Eliminar Definitivamente</button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default Suscripciones;