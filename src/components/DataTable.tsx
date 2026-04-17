import { useState } from "react";

interface ColumnaConfig<T> {
  clave: keyof T;
  titulo: string;
}

interface DataTableProps<T extends object> {
  datos: T[];
  columnas: ColumnaConfig<T>[];
}

export function DataTable<T extends object>({ datos, columnas }: DataTableProps<T>) {
  const [edicion, setEdicion] = useState<Partial<T> | null>(null);
  const [filaEditando, setFilaEditando] = useState<number | null>(null);

  function iniciarEdicion(fila: T, index: number) {
    setEdicion({ ...fila });
    setFilaEditando(index);
  }

  function cancelarEdicion() {
    setEdicion(null);
    setFilaEditando(null);
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
        <thead>
          <tr>
            {columnas.map((col) => (
              <th
                key={String(col.clave)}
                style={{ padding: "8px 12px", borderBottom: "2px solid #ddd", textAlign: "left" }}
              >
                {col.titulo}
              </th>
            ))}
            <th style={{ padding: "8px 12px", borderBottom: "2px solid #ddd" }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {datos.map((fila, index) => (
            <tr key={index} style={{ backgroundColor: index % 2 === 0 ? "#f9f9f9" : "white" }}>
              {columnas.map((col) => (
                <td key={String(col.clave)} style={{ padding: "8px 12px", borderBottom: "1px solid #eee" }}>
                  {filaEditando === index
                    ? String(edicion?.[col.clave] ?? "")
                    : String(fila[col.clave])}
                </td>
              ))}
              <td style={{ padding: "8px 12px", borderBottom: "1px solid #eee" }}>
                {filaEditando === index ? (
                  <button onClick={cancelarEdicion}>Cancelar</button>
                ) : (
                  <button onClick={() => iniciarEdicion(fila, index)}>Editar</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}