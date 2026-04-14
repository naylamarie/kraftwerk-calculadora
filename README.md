# Kraftwerk Calculadora Científica Web

El diseño fue inspirado en la calculadora Casio fx-501P que aparece de forma ilustrativa en **"Pocket Calculator"**, el icónico track de Kraftwerk del álbum _Computer World_ (1981).

---

## 🎛️ Inspiración

<p align="center">
  <img src="referencia.jpg" alt="Pocket Calculator" width="400"/>
</p>

"Pocket Calculator" es uno de los tracks más emblemáticos de _Computer World_ (1981), donde Kraftwerk celebra la calculadora de bolsillo como símbolo de la nueva era digital. Este proyecto toma esa imagen como referencia visual directa: la misma paleta amarillo/negro, la disposición de los botones en filas de 6 y 5 columnas, las etiquetas diminutas sobre cada tecla, y la tipografía monoespaciada de la pantalla LCD.

---

## ✨ Características

- **Operaciones básicas** — suma, resta, multiplicación, división
- **Funciones científicas** — `sin`, `cos`, `tan`, `log` (base 10), `ln` (logaritmo natural)
- **Potenciación** — mediante el botón `X-M` (mapeado a `^`)
- **Notación científica** — con `EXP` (ej: `3EXP5` → `3×10⁵`)
- **Cierre automático de paréntesis** — las funciones trig no requieren cerrar manualmente
- **C / AC** — borrado de último carácter o limpieza completa
- **Manejo de errores** — muestra `ERROR` ante expresiones inválidas

---

## 🗂️ Estructura del proyecto

```
kraftwerk-calculadora/
├── index.html      # Estructura HTML de la calculadora
├── style.css       # Estilos y paleta visual (Variables CSS)
├── script.js       # Lógica de evaluación de expresiones (math.js)
├── captura.PNG     # Captura de pantalla de la calculadora
└── referencia.jpg  # Imagen de referencia
```

---

## 🚀 Uso

La calculadora está disponible online en:

🔗 **[https://naylamarie.github.io/kraftwerk-calculadora/](https://naylamarie.github.io/kraftwerk-calculadora/)**

También podés correrlo localmente sin instalación ni servidor. Basta con abrir `index.html` en cualquier navegador moderno:

```bash
# Clonar el repositorio
git clone https://github.com/naylamarie/kraftwerk-calculadora.git

# Abrir en el navegador
cd kraftwerk-calculadora
open index.html   # macOS
xdg-open index.html  # Linux
start index.html  # Windows
```

---

## 🔢 Funciones disponibles

| Botón           | Función                      | Ejemplo  | Resultado |
| --------------- | ---------------------------- | -------- | --------- |
| `SIN`           | Seno (en grados)             | `SIN90`  | `1`       |
| `COS`           | Coseno (en grados)           | `COS60`  | `0.5`     |
| `TAN`           | Tangente (en grados)         | `TAN45`  | `1`       |
| `LOG`           | Logaritmo base 10            | `LOG100` | `2`       |
| `LN`            | Logaritmo natural            | `LN1`    | `0`       |
| `X-M`           | Potenciación (`^`)           | `2X-M8`  | `256`     |
| `EXP`           | Notación científica (`×10ⁿ`) | `3EXP5`  | `300000`  |
| `[( ---`        | Abre paréntesis              | `(2+3)`  | `5`       |
| `5 --- )]`      | Cierra paréntesis            | `(2+3)`  | `5`       |
| `+` `-` `×` `÷` | Operaciones básicas          | `8÷4`    | `2`       |
| `C`             | Borra el último carácter     | —        | —         |
| `AC`            | Limpia toda la pantalla      | —        | —         |

---

## 🛠️ Tecnologías

- **HTML5 / CSS3 / JavaScript** — sin frameworks
- **[math.js](https://mathjs.org/)** `v12.4.1` — evaluación de expresiones matemáticas
- **[Michroma](https://fonts.google.com/specimen/Michroma)** — tipografía de botones y etiquetas
- **[Share Tech Mono](https://fonts.google.com/specimen/Share+Tech+Mono)** — tipografía de pantalla LCD

---

## 📸 Captura de la calculadora

<p align="center">
  <img src="captura.PNG" alt="Kraftwerk Calculadora Científica Web" width="320"/>
</p>

---

## 🎨 Paleta de colores

| Variable     | Color     | Uso                      |
| ------------ | --------- | ------------------------ |
| `--yellow`   | `#f7e608` | Cuerpo de la calculadora |
| `--black`    | `#0a0a0a` | Panel superior y botones |
| `--lcd`      | `#9ead86` | Fondo de pantalla LCD    |
| `--lcd-text` | `#2b3018` | Texto en pantalla LCD    |

---
