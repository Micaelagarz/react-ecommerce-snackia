# 🌱 Snackia — E-Commerce de Productos Naturales y Dietética

**Snackia** es una aplicación web de comercio electrónico desarrollada con React y Firebase, orientada a una tienda de alimentos naturales y dietética. Incluye navegación por categorías y ofertas, carrito de compras persistente, lista de favoritos, reseñas de clientes con moderación, autenticación con control de roles y un panel de administración completo para gestionar el catálogo.

🔗 **Demo en vivo:** [Agregá tu enlace de Vercel acá](https://tu-app.vercel.app)

---

## 📸 Capturas de pantalla

| Inicio y Destacados | Catálogo de Productos |
| :---: | :---: |
| ![Inicio](./screenshots/home.png) | ![Catálogo](./screenshots/catalog.png) |

| Reseñas de Clientes | Panel de Administración |
| :---: | :---: |
| ![Reseñas](./screenshots/reviews.png) | ![Administración](./screenshots/management.png) |

---

## ✨ Características principales

### 🛍️ Tienda y experiencia de compra
- **Página de inicio dinámica:** Banner principal (`Hero`), tarjetas de beneficios con animaciones activadas por scroll (`IntersectionObserver`), encabezado fijo con efecto vidrio esmerilado al desplazarse y sección **Highlights** con pestañas (*Top Sellers* y *New Arrivals*).
- **Catálogo, búsqueda y filtros:** Exploración por categorías (*Nuts and seeds, Gluten-free snacks, Spreads, Oils, Whole foods, Grains and cereals, Organic products, Infusions*), sección dedicada de **Offers** y barra de búsqueda en tiempo real en el encabezado.
- **Vista de detalle de producto:** Página individual con descripción, precio, stock disponible y valoración.
- **Carrito de compras persistente:** Permite agregar productos, modificar cantidades o eliminar artículos con persistencia automática en `localStorage` y validación de stock disponible.
- **Lista de favoritos:** Guardado y gestión de productos favoritos mediante botones reutilizables con íconos SVG personalizados.

### ⭐ Comunidad y cuentas de usuario
- **Reseñas de clientes:** Selector interactivo de 5 estrellas y formulario de envío almacenado en Firestore con sistema de moderación previa (`approved`).
- **Autenticación y rutas protegidas:** Registro, inicio de sesión y perfil de usuario, junto con protección de rutas por rol (`ProtectedRoute`) que restringe la administración del catálogo a cuentas con rol `admin`.
- **Contacto e información:** Formulario de contacto integrado y sección institucional (*About Us*).

### 🛠️ Panel de administración (`/management`)
- **CRUD completo de productos:** Creación, edición y eliminación en tiempo real con modal de confirmación.
- **Subida de imágenes:** Carga directa de archivos mediante la **API de ImgBB** con vista previa local instantánea.
- **Validación de formularios:** Control estricto del lado del cliente con `react-hook-form` (campos obligatorios, contador de caracteres y validación para evitar precios o stocks negativos).

---

## 🧰 Tecnologías utilizadas

- **Frontend:** React, React Router DOM
- **Estilos:** CSS Modules y variables CSS globales (diseño responsive)
- **Backend y Base de Datos:** Firebase (Firestore y Authentication)
- **Formularios y Validaciones:** React Hook Form
- **Alojamiento de Imágenes:** ImgBB API
- **Notificaciones e Íconos:** Sonner (toasts), Font Awesome y componentes SVG personalizados
- **Empaquetador y Despliegue:** Vite, Vercel

---

## 📁 Estructura del proyecto

```text
src/
├── components/
│   ├── AboutUs/          # Historia e información de la marca
│   ├── Cart/             # Vista del carrito (CartView) y widget del header (CartWidget)
│   ├── ContactForm/      # Formulario de contacto para clientes
│   ├── FavoriteButton/   # Botón reutilizable para marcar favoritos
│   ├── FavoritesList/    # Listado de productos guardados en favoritos
│   ├── Header/           # Navegación responsive, buscador y header dinámico en Home
│   ├── Hero/             # Banner principal de bienvenida
│   ├── Highlights/       # Grilla filtrable de Top Sellers y New Arrivals
│   ├── Home/             # Estructura de la página de inicio y animaciones por scroll
│   ├── ItemList/         # Catálogo, tarjeta Item y vista ProductDetail
│   ├── Login/            # Inicio de sesión de usuarios
│   ├── Management/       # Panel CRUD de productos y modal de confirmación de borrado
│   ├── ProductForm/      # Formulario de alta/edición con subida de imagen a ImgBB
│   ├── Profile/          # Perfil del usuario autenticado
│   ├── ProtectedRoute/   # Protección de rutas por sesión y rol
│   ├── Register/         # Registro de nuevos usuarios
│   ├── Reviews/          # Listado de reseñas y formulario de calificación
│   └── StarRating/       # Componente SVG reutilizable de estrellas y puntuación
├── context/              # Contextos globales (CartContext, FavoritesContext y Auth)
├── firebase/             # Configuración e inicialización de Firebase
└── App.jsx               # Definición de rutas y configuración global de notificaciones
```

---

## 🚀 Instalación y ejecución local

### 1. Clonar el repositorio
```bash
git clone [https://github.com/tu-usuario/tu-repositorio.git](https://github.com/tu-usuario/tu-repositorio.git)
cd tu-repositorio
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Creá un archivo `.env` en la raíz del proyecto con las credenciales de tu proyecto de Firebase:
```env
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_auth_domain
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_messaging_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

### 4. Iniciar el servidor de desarrollo
```bash
npm run dev
```

---

## 📄 Licencia

Proyecto desarrollado con fines educativos y de portafolio.
