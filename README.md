# Rick and Morty CRUD

Aplicación React responsive para explorar personajes de la API oficial de Rick and Morty y administrar favoritos persistentes.

## Funcionalidades

- Catálogo paginado con búsqueda por nombre y filtro por estado.
- Ficha detallada de cada personaje.
- CRUD de favoritos con notas personales, validación y confirmación de eliminación.
- Persistencia de favoritos y preferencia de tema en `localStorage`.
- Tema claro/oscuro, estados de carga y recuperación de errores.

## Estructura

- `components/`: piezas reutilizables de interfaz.
- `context/`: estado global del tema.
- `hooks/`: lógica reutilizable de personajes y favoritos.
- `pages/`: vistas principales de la aplicación.
- `services/`: comunicación con la API externa.
- `utils/`: traducciones y transformaciones de datos.
- `styles/`: estilos globales.

## Comandos

```bash
npm run dev
npm run build
npm run lint
```

La información de personajes proviene de [Rick and Morty API](https://rickandmortyapi.com/api/).
