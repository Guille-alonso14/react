import { DataTable } from "./components/DataTable";
import { calcularDiasEntre } from "./components/FechaUtils";

interface Estudiante {
  id: string;
  nombre: string;
  email: string;
  nota: number;
}

const estudiantes: Estudiante[] = [
  { id: "EST-001", nombre: "Guillermo Alonso", email: "guillermo@uni.es", nota: 8.5 },
  { id: "EST-002", nombre: "Ana García", email: "ana@uni.es", nota: 7.2 },
  { id: "EST-003", nombre: "Carlos López", email: "carlos@uni.es", nota: 9.1 },
];

const columnas = [
  { clave: "id" as const, titulo: "ID" },
  { clave: "nombre" as const, titulo: "Nombre" },
  { clave: "email" as const, titulo: "Email" },
  { clave: "nota" as const, titulo: "Nota" },
];

const diasDesdeInicio = calcularDiasEntre(new Date("2024-09-01"), new Date());

function App() {
  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Sistema universitario</h1>
      <p>Días desde inicio del curso: <strong>{diasDesdeInicio}</strong></p>
      <h2>Estudiantes</h2>
      <DataTable datos={estudiantes} columnas={columnas} />
    </div>
  );
}

export default App;