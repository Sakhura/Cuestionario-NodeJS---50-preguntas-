# 🟢 Node.js Quiz — 50 Preguntas

Cuestionario interactivo de **50 preguntas** sobre Node.js, organizado en 4 niveles de dificultad, con feedback explicativo en cada respuesta.

![Node.js Quiz Preview](https://img.shields.io/badge/Node.js-Quiz-68a063?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Preguntas](https://img.shields.io/badge/Preguntas-50-8fcf88?style=flat-square)
![Niveles](https://img.shields.io/badge/Niveles-4-8fcf88?style=flat-square)
![Licencia](https://img.shields.io/badge/Licencia-MIT-8fcf88?style=flat-square)

---

## 📋 Descripción

Aplicación web estática que permite evaluar y reforzar conocimientos de Node.js, desde conceptos básicos hasta temas avanzados de arquitectura y rendimiento. Cada pregunta incluye una explicación detallada de la respuesta correcta.

---

## 🎯 Niveles de dificultad

| Nivel | Preguntas | Temas |
|-------|-----------|-------|
| 🟢 **Fácil** | 1 – 12 | Qué es Node.js, npm, módulos nativos, `__dirname`, `package.json` |
| 🟡 **Medio** | 13 – 28 | Event Loop, Express, middlewares, `async/await`, Streams, `process.env` |
| 🔴 **Difícil** | 29 – 42 | Fases del Event Loop, libuv, cluster, memory leaks, Worker Threads, PM2 |
| 🟣 **Experto** | 43 – 50 | Orden de microtasks, GC de V8, AsyncLocalStorage, child_process, Corepack |

---

## 🚀 Cómo usar

El proyecto es completamente estático. No requiere instalación ni dependencias.

```bash
# 1. Clona el repositorio
git clone https://github.com/Sakhura/Cuestionario-NodeJS---50-preguntas-.git

# 2. Abre el archivo principal en tu navegador
open index.html
```

O simplemente arrastra `index.html` a tu navegador favorito.

---

## 🗂️ Estructura del proyecto

```
Cuestionario-NodeJS---50-preguntas-/
├── index.html          # Estructura HTML (3 pantallas: inicio, quiz, resultados)
├── css/
│   └── styles.css      # Estilos con tema Node.js (verde oscuro)
├── js/
│   └── script.js       # Lógica del quiz, banco de preguntas y Event Loop
└── README.md
```

---

## ✨ Características

- **50 preguntas** ordenadas por dificultad progresiva
- **Feedback inmediato** con explicación detallada en cada respuesta
- **Atajos de teclado**: `A/B/C/D` o `1/2/3/4` para responder · `Enter/Space` para avanzar
- **Barra de progreso** y contador de puntaje en tiempo real
- **Pantalla de resultados** con rank, precisión y estadísticas
- **Diseño responsive** adaptado a móvil y escritorio
- **Tema visual** inspirado en la identidad de Node.js

---

## 🏆 Sistema de ranking

| Puntaje | Rango |
|---------|-------|
| 45 – 50 | 🏆 Node.js Expert |
| 35 – 44 | 🔥 Node.js Avanzado |
| 22 – 34 | ⚡ Node.js Intermedio |
| 12 – 21 | 📚 Node.js Principiante |
| 0 – 11  | 🌱 Node.js Novato |

---

## 🛠️ Tecnologías

- **HTML5** + **CSS3** (variables CSS, animaciones, responsive)
- **JavaScript ES6+** (sin frameworks, vanilla JS puro)
- **Google Fonts**: JetBrains Mono + Unbounded

---

## 👩‍💻 Autora

**Sabina Romero**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Sabina%20Romero-0077B5?style=flat-square&logo=linkedin)](https://www.linkedin.com/in/sabina-romeror/)
[![GitHub](https://img.shields.io/badge/GitHub-Sakhura-181717?style=flat-square&logo=github)](https://github.com/Sakhura)

---

## 📄 Licencia

Este proyecto está bajo la licencia **MIT**. Libre para usar, modificar y distribuir.