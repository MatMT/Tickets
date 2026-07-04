# Rifary 🎫✨
**Generador Profesional de Talonarios y Rifas de Alto Volumen con Control Exacto de Papel**

[![Estado: Activo](https://img.shields.io/badge/Estado-Activo-059669?style=for-the-badge&logo=checkmarx&logoColor=white)](https://github.com/)
[![Tecnología: Vanilla JS](https://img.shields.io/badge/Stack-Vanilla%20JS%20%7C%20HTML5%20%7C%20CSS3-3b82f6?style=for-the-badge&logo=javascript&logoColor=white)](https://developer.mozilla.org/es/docs/Web/JavaScript)
[![Licencia: MIT](https://img.shields.io/badge/Licencia-MIT-f59e0b?style=for-the-badge)](https://opensource.org/licenses/MIT)

**Rifary**s es una aplicación web moderna, ultraligera y sin dependencias pesadas diseñada para crear, generar e imprimir talonarios de rifas y sorteos a gran escala. Está diseñada bajo una filosofía **"Paper-First" (Primero el Papel)**, garantizando que cada boleto encaje milimétricamente en hojas físicas sin cortes, desbordamientos ni errores de impresión.

---

## 🌟 Características Principales

### 📐 1. Control Exacto de Papel (Paper-First Design)
* **Soporte Milimétrico Multi-Formato**: Configuración nativa para **Carta / Letter** (215.9 x 279.4 mm), **A4** (210 x 297 mm) y **Oficio / Legal** (215.9 x 355.6 mm).
* **Cálculo de Densidad Dinámico**: El motor calcula cuántos boletos caben exactamente por hoja (desde 4 boletos grandes hasta 24 boletos compactos por hoja) y ajusta los márgenes y alturas para evitar que una fila se parta entre dos páginas.
* **Estilos de Boleto**:
  * **Rectangular (Clásico)**: Boleto horizontal con talón/urna desprendible a la izquierda y comprobante del comprador a la derecha.
  * **Cuadrado (Tipo Ticket)**: Formato compacto ideal para maximizar la cantidad de boletos por hoja en eventos de masiva concurrencia.

### 🔢 2. Numeración Correlativa Inteligente
* **Dos Modos de Cálculo**:
  * **Por Cantidad (`+ boletos`)**: Indicas el número inicial (ej. `37`) y la cantidad a producir (ej. `100`). El sistema calcula automáticamente el cierre: `del N° 0037 al N° 0136`.
  * **Hasta N° Objetivo (`Alcanzar un total`)**: Indicas el número inicial y tu número final deseado. El sistema deduce la cantidad exacta de boletos necesarios para alcanzar tu meta sin restas manuales.
* **Formateo con Ceros a la Izquierda**: Selector de 3 a 6 dígitos (ej. `N° 001`, `N° 0001`, `N° 000001`).
* **Marca de Agua de Seguridad**: El número de boleto se imprime con baja opacidad en el fondo de cada talón y comprobante como medida anti-falsificación.

### ✨ 3. Asistente de Optimización de Papel
* **Detección de Espacios Vacíos**: Si tu lote deja huecos en blanco en la última hoja impresa (ej. 4 boletos en una hoja con capacidad para 12), el sistema lo detecta al instante.
* **Botón de Acción Rápida (`✨ Completar Hoja`)**: Con un solo clic, añade los boletos faltantes para llenar el 100% de la última hoja, evitando el desperdicio de papel y desapareciendo automáticamente una vez optimizado.

### ⚡ 4. Rendimiento Procedimental Anti-Congelamiento
* **Carga Asíncrona por Lotes (`setTimeout`, Event Loop)**: Al generar cientos o miles de boletos (con tope estricto de 500 por lote para máxima estabilidad), el renderizador procesa en segundo plano liberando el Hilo Principal (Main Thread) cada 3 hojas.
* **Experiencia 100% Fluida**: El navegador jamás se congela ni muestra la alerta de *"Esta página no responde"*. Incluye una barra de progreso parpadeante en tiempo real (`⚡ Generando... XX%`) y control de concurrencia mediante tokens (`renderJobId`).

### 🎨 5. Personalización y Diseño Visual Premium
* **Paletas Curadas y Color Personalizado**: Elige entre temas elegantes (Verde Esmeralda, Azul Zafiro, Rosa Rosae, Amarillo Ámbar, Pizarra Oscura) o usa el **Selector de Color Personalizado** con degradado cromático.
* **Logotipos e Imágenes**: Sube el logo de tu institución o premio (PNG, JPG, WebP) con conversión automática a Base64 y almacenamiento local.
* **Rango de Fechas Inteligente**: Soporte para días únicos o rangos de sorteo (ej. *Sorteo: Del 4 al 5 de Julio de 2026*) con formateo gramatical automático en español.

### 💾 6. Gestor de Proyectos Local ("Mis Talonarios")
* **Autoguardado Silencioso**: Todo lo que escribes y configuras se guarda automáticamente en el `localStorage` del navegador.
* **Gestión Completa**: Crea un **Nuevo Talonario** desde cero con confirmación de seguridad, guarda múltiples proyectos con su fecha y hora, duplícalos para crear variantes o elimínalos cuando ya no los necesites.

### 🖨️ 7. Impresión Limpia y Nombres de PDF Dinámicos
* **Blanqueo Total en Impresión (`@media print`)**: Eliminación completa de fondos oscuros, sombras y barras de navegación en el papel. Impresión 100% blanca y limpia.
* **Sin Páginas Negras ni Saltos Fantasma**: Neutralización de márgenes y separaciones de pantalla durante la impresión, evitando páginas intermedias oscuras o saltos vacíos al final del documento.
* **Nombres de PDF Dinámicos**: Al hacer clic en "Guardar como PDF" en tu navegador, el archivo tomará automáticamente el título de tu rifa y el rango de boletos:
  `Gran Rifa Pro-Acólitos (Boletos 0001 al 0100).pdf`

---

## 🚀 Instalación y Uso (Cero Configuración)

Rifary no requiere servidores backend, bases de datos ni instalación de librerías complejas. Funciona directamente en tu navegador web.

1. **Clona o descarga el repositorio**:
   ```bash
   git clone https://github.com/tu-usuario/rifary.git
   cd rifary
   ```
2. **Abre el archivo**:
   Simplemente haz doble clic en `index.html` y se abrirá en tu navegador favorito (Chrome, Edge, Firefox, Safari).
3. *(Opcional)* **Servidor Local**:
   Si prefieres ejecutarlo mediante un servidor local:
   ```bash
   npx serve .
   # o si usas Python:
   python3 -m http.server 8000
   ```

---

## 📂 Estructura del Proyecto

```text
rifary/
│
├── index.html     # Estructura semántica, paneles de control (Acordeones 1-4), modales y vista previa
├── index.css      # Reglas antiparate, sistema de impresión profesional (@media print) y scrollbars
├── app.js         # Motor procedimental asíncrono, cálculos matemáticos, gestor de estado y localStorage
└── README.md      # Documentación oficial del proyecto
```

---

## 🛠️ Tecnologías Utilizadas

* **HTML5 Semántico**: Estructura limpia y accesible con controles de formulario avanzados.
* **CSS3 & Tailwind CSS (CDN)**: Utilidades de diseño moderno, modo oscuro (Dark Mode), Glassmorphism y animaciones suaves.
* **Vanilla JavaScript (ES6+)**: Lógica reactiva, Event Loop para renderizado por lotes, manipulación del DOM y API de almacenamiento local.
* **Lucide Icons**: Iconografía vectorial limpia y moderna precargada en el navegador.

---

## 🤝 Contribuciones y Soporte

¡Las contribuciones son bienvenidas! Si deseas mejorar la optimización de papel, agregar nuevos tamaños de boleto o estilos de exportación:
1. Haz un Fork del proyecto.
2. Crea una rama para tu función (`git checkout -b feature/NuevaFuncion`).
3. Haz commit de tus cambios (`git commit -m 'Agrega nueva función'`).
4. Haz Push a la rama (`git push origin feature/NuevaFuncion`).
5. Abre un Pull Request.

---

<div align="center">
  <p>Diseñado con pasión para optimizar cada gota de tinta y milímetro de papel. 🎫🚀</p>
</div>
