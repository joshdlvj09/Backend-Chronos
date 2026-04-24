# Chronos Backend

Backend de la aplicación **Chronos** — registro de películas, series y libros.

## Tecnologías
- Node.js + Express
- MongoDB Atlas + Mongoose
- JWT para autenticación
- bcryptjs para hashing de contraseñas

## Instalación

```bash
npm install
```

## Configuración

Renombra `.env.example` a `.env` y llena los valores:

```
PORT=5000
MONGO_URI=mongodb+srv://<usuario>:<password>@cluster0.xxxxx.mongodb.net/chronos?retryWrites=true&w=majority
JWT_SECRET=tu_secreto_aqui
NODE_ENV=development
```

## Correr el servidor

```bash
# Desarrollo (con nodemon)
npm run dev

# Producción
npm start
```

---

## Endpoints

### Usuarios (`/api/usuarios`)

| Método | Ruta | Acceso | Descripción |
|--------|------|--------|-------------|
| POST | `/api/usuarios/register` | Público | Registrar usuario |
| POST | `/api/usuarios/login` | Público | Login |
| GET | `/api/usuarios/perfil` | Privado | Ver perfil |
| PUT | `/api/usuarios/perfil` | Privado | Actualizar perfil |
| DELETE | `/api/usuarios/perfil` | Privado | Eliminar cuenta |

### Media (`/api/media`)

| Método | Ruta | Acceso | Descripción |
|--------|------|--------|-------------|
| GET | `/api/media` | Privado | Obtener toda la lista |
| GET | `/api/media?tipo=pelicula` | Privado | Filtrar por tipo |
| GET | `/api/media?estado=pendiente` | Privado | Filtrar por estado |
| GET | `/api/media/:id` | Privado | Obtener uno por ID |
| POST | `/api/media` | Privado | Crear nuevo registro |
| PUT | `/api/media/:id` | Privado | Actualizar registro |
| DELETE | `/api/media/:id` | Privado | Eliminar registro |

---

## Autenticación

Las rutas privadas requieren el header:

```
Authorization: Bearer <token>
```

El token se obtiene al hacer login o registro.

---

## Ejemplos de Body (JSON)

### Registro
```json
{
  "nombre": "Juan",
  "email": "juan@email.com",
  "password": "123456"
}
```

### Login
```json
{
  "email": "juan@email.com",
  "password": "123456"
}
```

### Crear Media
```json
{
  "titulo": "Inception",
  "tipo": "pelicula",
  "estado": "terminado",
  "notas": "Excelente película, el final es abierto."
}
```

### Actualizar Media
```json
{
  "estado": "terminado",
  "notas": "Terminé de verla, muy buena."
}
```

---

## Estructura del Proyecto

```
CHRONOS_BACKEND/
├── config/
│   └── db.js
├── controllers/
│   ├── userController.js
│   └── mediaController.js
├── middlewares/
│   ├── authMiddleware.js
│   └── errorMiddleware.js
├── models/
│   ├── userModel.js
│   └── mediaModel.js
├── routes/
│   ├── userRoutes.js
│   └── mediaRoutes.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── server.js
```
