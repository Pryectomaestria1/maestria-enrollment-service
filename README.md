# Maestria - Enrollment Service 🎓

Microservicio encargado de gestionar las inscripciones de los estudiantes a los cursos y realizar el seguimiento de su progreso en las lecciones. Utiliza PostgreSQL con Prisma y se conecta a RabbitMQ para recibir los eventos de compra asíncronos emitidos por el microservicio de ventas.

## 🚀 Requisitos e Instalación

### 1. Contratos gRPC (Obligatorio)
Clona el repositorio de contratos en el **mismo directorio padre** donde está este microservicio con el nombre `grpc-contracts`:

```bash
# Desde el directorio padre común:
git clone https://github.com/Pryectomaestria1/maestria-grpc-contracts.git grpc-contracts
```

La estructura de carpetas debe quedar así:
```
directorio-padre/
├── maestria-enrollment-service/  (Este repositorio)
└── grpc-contracts/
```

### 2. Base de Datos (Prisma)
Asegúrate de tener la infraestructura de Docker encendida (`docker-compose up -d` en el gateway) y configura la conexión a la base de datos **independiente** de este servicio:

```bash
cp .env.example .env
npm install
npm run prisma:push
```

Este servicio usa la base de datos `enrollment_db` (no compartida con otros microservicios).

### 3. Ejecución del Servicio
Inicia el microservicio en modo desarrollo (corre en el puerto gRPC `50054` y escucha la cola `sales_queue` en RabbitMQ):

```bash
npm run start:dev
```
