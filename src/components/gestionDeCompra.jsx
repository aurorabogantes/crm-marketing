import "./GenerarOrdenCompra.css";

export default function GenerarOrdenCompra() {
  const ordenes = [
    {
      codigo: "OC-001",
      proveedor: "Dell Technologies",
      fecha: "2026-07-14",
      estado: "Pendiente",
      total: "₡565,000",
    },
    {
      codigo: "OC-002",
      proveedor: "Logitech Costa Rica",
      fecha: "2026-07-12",
      estado: "Aprobada",
      total: "₡125,000",
    },
    {
      codigo: "OC-003",
      proveedor: "HP Costa Rica",
      fecha: "2026-07-10",
      estado: "Recibida",
      total: "₡890,000",
    },
  ];

  return (
    <div className="crear-page">

      <div className="crear-header">
        <div>
          <h1 className="crear-titulo">
            Generación de Orden de Compra
          </h1>

          <p className="crear-subtitulo">
            Komercio Solutions · Gestión de Compras y Proveedores
          </p>
        </div>
      </div>

      <div className="crear-card">

        <form className="crear-form">

          {/* Información General */}
          <div className="form-seccion">

            <h3 className="seccion-titulo">
              Información General
            </h3>

            <div className="form-grid">

              <div className="form-group">
                <label>Código Orden</label>
                <input type="text" placeholder="OC-004" />
              </div>

              <div className="form-group">
                <label>Fecha</label>
                <input type="date" />
              </div>

              <div className="form-group">
                <label>Proveedor</label>

                <select>
                  <option>Seleccione un proveedor</option>
                  <option>Dell Technologies</option>
                  <option>HP Costa Rica</option>
                  <option>Logitech Costa Rica</option>
                  <option>Samsung Business</option>
                </select>

              </div>

              <div className="form-group">

                <label>Estado</label>

                <select>
                  <option>Pendiente</option>
                  <option>Aprobada</option>
                  <option>Recibida</option>
                </select>

              </div>

            </div>

          </div>

          {/* Productos */}

          <div className="form-seccion">

            <h3 className="seccion-titulo">
              Producto
            </h3>

            <div className="form-grid">

              <div className="form-group">

                <label>Producto</label>

                <select>
                  <option>Seleccione un producto</option>
                  <option>Laptop HP ProBook 450</option>
                  <option>Monitor Samsung 24"</option>
                  <option>Mouse Logitech MX Master</option>
                  <option>Teclado Dell KB216</option>
                </select>

              </div>

              <div className="form-group">
                <label>Cantidad</label>
                <input type="number" placeholder="1" />
              </div>

              <div className="form-group">
                <label>Precio Unitario</label>
                <input type="number" placeholder="450000" />
              </div>

              <div className="form-group">
                <label>Subtotal</label>
                <input type="text" value="₡450,000" readOnly />
              </div>

            </div>

          </div>

          {/* Resumen */}

          <div className="form-seccion">

            <h3 className="seccion-titulo">
              Resumen
            </h3>

            <div className="form-grid">

              <div className="form-group">
                <label>Subtotal</label>
                <input value="₡450,000" readOnly />
              </div>

              <div className="form-group">
                <label>IVA (13%)</label>
                <input value="₡58,500" readOnly />
              </div>

              <div className="form-group">
                <label>Total</label>
                <input value="₡508,500" readOnly />
              </div>

            </div>

          </div>

          <div className="crear-acciones">

            <button
              type="button"
              className="btn-cancelar"
            >
              Cancelar
            </button>

            <button
              type="submit"
              className="btn-guardar"
            >
              Generar Orden
            </button>

          </div>

        </form>

      </div>

      {/* Tabla */}

      <div className="tabla-container">

        <h2 className="tabla-titulo">
          Órdenes de Compra Generadas
        </h2>

        <table>

          <thead>

            <tr>
              <th>Código</th>
              <th>Proveedor</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Total</th>
            </tr>

          </thead>

          <tbody>

            {ordenes.map((orden) => (

              <tr key={orden.codigo}>
                <td>{orden.codigo}</td>
                <td>{orden.proveedor}</td>
                <td>{orden.fecha}</td>
                <td>{orden.estado}</td>
                <td>{orden.total}</td>
              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}