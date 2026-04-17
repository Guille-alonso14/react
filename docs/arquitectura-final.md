# Arquitectura final — Ejercicio 4

## Cómo TypeScript reduce errores en tiempo de ejecución

### Genéricos
`DataTable<T>` y `obtenerRecurso<T>` permiten reutilizar lógica sin perder
seguridad de tipos. En JavaScript estándar, pasar datos incorrectos a un
componente o función solo falla en ejecución. Con TypeScript, el compilador
detecta el error antes de ejecutar nada.

### Uniones Discriminadas
`EstadoMatricula` con su propiedad `tipo` como discriminante garantiza que
cada caso del `switch` accede únicamente a las propiedades que le
corresponden. En JavaScript, acceder a `estado.asignaturas` cuando el estado
es "FINALIZADA" devuelve `undefined` silenciosamente. TypeScript lo impide
en tiempo de compilación.

### Tipo `never` y análisis exhaustivo
El bloque `default` con `never` en el `switch` de `generarReporte` garantiza
que si en el futuro se añade un nuevo estado a `EstadoMatricula`, el
compilador forzará a actualizar la función. En JavaScript este error solo
aparecería en producción.

### Tipos de utilidad
`Partial<T>` en el estado de edición de `DataTable` permite gestionar filas
en edición donde no todos los campos están rellenos todavía, sin necesidad
de hacer todas las propiedades opcionales en la interfaz original.

## Comparación con JavaScript estándar
En JavaScript, todos estos errores aparecerían en tiempo de ejecución,
posiblemente en producción y difíciles de rastrear. TypeScript los convierte
en errores de compilación, detectados durante el desarrollo.