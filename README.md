# Examen 3

Aplicación web interactiva desarrollada con Angular 19 que integra múltiples APIs para proporcionar información sobre Rick and Morty, Pokémon, episodios y repositorios de GitHub.

## Características

- Integración con APIs externas (Rick and Morty, Pokémon, GitHub)
- Componentes reutilizables bien estructurados
- Gestión de estado con RxJS
- Interfaz responsiva y moderna
- Navegación fluida entre secciones

## Requisitos

- Node.js (v18+)
- npm (v9+)

## Instalación

```bash
git clone https://github.com/sintaxyserror/Examen2.git
cd examen3
npm install
```

## Desarrollo

```bash
# Ejecutar servidor de desarrollo
npm start
# o
ng serve
```

Accede a la aplicación en `http://localhost:4200/`

## Compilar

```bash
ng build
```

## Pruebas

```bash
ng test
```

## Estructura

```
src/
├── app/
│   ├── components/
│   │   ├── carrusel/
│   │   ├── episode/
│   │   ├── github/
│   │   └── header/
│   ├── views/
│   │   ├── ejercicio1/
│   │   ├── ejercicio2/
│   │   └── ejercicio3/
│   ├── services/
│   ├── models/
│   └── app.routes.ts
├── public/
└── styles.css
```

## Secciones Principales

- **Ejercicio 1**: Integración de APIs y componentes básicos
- **Ejercicio 2**: Consumo avanzado de datos externos
- **Ejercicio 3**: Carrusel dinámico e integración de GitHub

## Licencia

MIT

---

Desarrollado con Angular 19
