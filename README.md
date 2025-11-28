# Sistema de Autenticación Web - UMSA

Proyecto de Informática - Primer Semestre

## 📌 Descripción del Proyecto

Sistema completo de registro, inicio de sesión y recuperación de contraseña con validaciones usando expresiones regulares y seguridad básica.

## 🚀 Funcionalidades

### ✅ Módulo de Registro
- Registro de nuevos usuarios con validación de datos
- Campos obligatorios: nombre completo, correo, móvil y contraseña
- Validación con expresiones regulares
- Opción de mostrar/ocultar contraseña

### ✅ Módulo de Inicio de Sesión
- Login con correo y contraseña
- Sistema de intentos fallidos (máximo 3)
- Bloqueo automático de cuenta tras 3 intentos
- Mensaje de bienvenida personalizado
- Opción de mostrar/ocultar contraseña

### ✅ Módulo de Recuperación de Contraseña
- Recuperación mediante correo electrónico
- Creación de nueva contraseña con validación
- Desbloqueo automático de cuenta
- Reinicio de contador de intentos

## 🔐 Expresiones Regulares Utilizadas

### 1. Correo Electrónico
```regex
/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
```
**Validación:** formato válido de correo electrónico

### 2. Nombre Completo
```regex
/^[A-Za-zÁÉÍÓÚÑáéíóúñ ]+$/
```
**Validación:** solo letras (con tildes) y espacios

### 3. Contraseña Segura
```regex
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/
```
**Validación:** 
- Mínimo 6 caracteres
- Al menos una mayúscula
- Al menos una minúscula
- Al menos un número
- Al menos un símbolo especial

### 4. Número de Móvil
```regex
/^[0-9]{7,12}$/
```
**Validación:** entre 7 y 12 dígitos numéricos

## 📂 Estructura del Proyecto

```
mi-proyecto/
│
├── html/
│   ├── index.html          # Página de inicio de sesión
│   ├── registro.html       # Página de registro
│   └── recuperar.html      # Página de recuperación
│
├── css/
│   └── estilos.css         # Estilos del sistema
│
├── js/
│   └── script.js           # Funciones JavaScript
│
└── README.md               # Este archivo
```

## 🔧 Tecnologías Utilizadas

- **HTML5** - Estructura de las páginas
- **CSS3** - Estilos y diseño
- **JavaScript** - Lógica del sistema
- **LocalStorage** - Almacenamiento de datos

## 💾 Almacenamiento de Datos

Los datos se guardan en el **localStorage** del navegador con la siguiente estructura:

```javascript
{
  nombre: "Juan Pérez",
  correo: "juan@ejemplo.com",
  movil: "12345678",
  password: "Pass123!",
  intentos: 0,
  bloqueado: false
}
```

## 🔒 Sistema de Bloqueo

1. El usuario tiene máximo **3 intentos** para ingresar correctamente
2. Cada intento fallido incrementa el contador
3. Al llegar a 3 intentos, la cuenta se **bloquea automáticamente**
4. Solo puede desbloquearse mediante **recuperación de contraseña**
5. Al recuperar la contraseña, se reinician los intentos y se desbloquea

## 📝 Cómo Usar el Sistema

### Registrarse:
1. Ir a la página de registro
2. Llenar todos los campos obligatorios
3. La contraseña debe cumplir con los requisitos de seguridad
4. Hacer clic en "Registrarse"

### Iniciar Sesión:
1. Ingresar correo y contraseña
2. Si los datos son correctos, verás un mensaje de bienvenida
3. Si fallas 3 veces, tu cuenta se bloqueará

### Recuperar Contraseña:
1. Hacer clic en "Recuperar contraseña"
2. Ingresar tu correo registrado
3. Crear una nueva contraseña
4. Tu cuenta se desbloqueará automáticamente

## 🌐 Enlaces del Proyecto

- **Repositorio en GitHub:** [Aquí colocar tu enlace]
- **GitHub Pages:** [Aquí colocar tu enlace]

## 👨‍💻 Autor

Estudiante de Informática - UMSA
Primer Semestre

## 📅 Fecha de Entrega

[Colocar fecha de entrega]

---

**Nota:** Este proyecto fue desarrollado como parte de las actividades académicas de la Universidad Mayor de San Andrés (UMSA).