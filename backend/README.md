# Backend - Sistema de Control de Rescate y Adopción Animal

API REST para registrar, consultar, actualizar y eliminar los casos del refugio. Los datos se guardan en MongoDB.

## Tecnologías

| Dependencia | Uso |
|---|---|
| Node.js 22.9 o superior | Entorno de ejecución |
| Express 5 | Servidor HTTP y rutas |
| MongoDB | Base de datos documental |
| Mongoose 9 | Modelos y validación de los datos |
| jsonwebtoken | Token de sesión (JWT) |
| bcryptjs | Cifrado de la clave de los usuarios |

## Estructura

```
backend/
├── .env.example          Variables de entorno de ejemplo
└── src/
    ├── server.js         Conecta la base de datos y levanta el servidor
    ├── app.js            Configuración de Express
    ├── config/           Conexión a MongoDB
    ├── models/           Colecciones rescates y usuarios
    ├── controllers/      Lógica de cada endpoint
    ├── routes/           Rutas de la API
    └── middlewares/      Autenticación y manejo de errores
db/
└── datos-iniciales.js    Casos de ejemplo
```

## Instrucciones de ejecución

1. Tener MongoDB en ejecución en el puerto 27017. Con la versión portable (.zip), creando antes la carpeta de datos:

   ```
   mongod --dbpath C:\mongodb\data
   ```

2. Instalar las dependencias:

   ```
   cd backend
   npm install
   ```

3. Copiar `.env.example` como `.env` y completar `JWT_SECRET`. El archivo `.env` no se sube al repositorio.

4. Cargar los casos de ejemplo (opcional), desde la raíz del repositorio:

   ```
   mongosh mongodb://127.0.0.1:27017/rescate_animal db/datos-iniciales.js
   ```

5. Iniciar el servidor desde la carpeta `backend`:

   ```
   npm start
   ```

La API queda disponible en `http://localhost:3000`.

## Colección `rescates`

| Atributo | Tipo | Valores |
|---|---|---|
| `id` | ObjectId | Lo genera MongoDB (`_id`) |
| `titulo` | Texto | Obligatorio, hasta 100 caracteres |
| `descripcion` | Texto | Obligatorio, hasta 1000 caracteres |
| `categoria` | Texto | `Perro`, `Gato`, `Silvestre` |
| `urgencia` | Texto | `Alta`, `Media`, `Baja` |
| `estado` | Texto | `Rescatado` (por defecto), `En Tratamiento`, `En Adopción`, `Adoptado` |

## Endpoints

| Método | Ruta | Descripción | Requiere sesión | Respuesta |
|---|---|---|---|---|
| GET | `/rescates` | Lista todos los casos | No | 200 |
| GET | `/rescates/{id}` | Busca un caso | No | 200 |
| POST | `/rescates` | Registra un caso | Sí | 201 |
| PUT | `/rescates/{id}` | Actualiza el estado o los detalles | Sí | 200 |
| DELETE | `/rescates/{id}` | Elimina un caso | Sí | 200 |
| POST | `/auth/registro` | Crea un usuario (`correo`, `clave`) | No | 201 |
| POST | `/auth/login` | Devuelve el token de sesión | No | 200 |

El token se envía en la cabecera `Authorization: Bearer <token>` y dura 2 horas.

Errores: `400` datos o id no válidos, `401` sin sesión, `404` caso no encontrado, `409` correo ya registrado.

## Pruebas con cURL

Listar los casos:

![GET /rescates](../docs/capturas/api-listar.png)

Buscar un caso por su id:

![GET /rescates/id](../docs/capturas/api-buscar.png)

Registrar un caso:

![POST /rescates](../docs/capturas/api-crear.png)

Actualizar el estado:

![PUT /rescates/id](../docs/capturas/api-actualizar.png)

Eliminar un caso:

![DELETE /rescates/id](../docs/capturas/api-eliminar.png)
