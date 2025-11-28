/*
 * ============================================================================
 * SISTEMA DE AUTENTICACIÓN WEB - UMSA
 * Proyecto de Informática - Primer Semestre
 * ============================================================================
 * 
 * Este archivo contiene la documentación de las funciones principales del 
 * sistema de autenticación desarrollado.
 * 
 * NOTA: El código JavaScript está incluido directamente en cada archivo HTML
 * para facilitar su comprensión y modificación.
 * 
 * ============================================================================
 * EXPRESIONES REGULARES UTILIZADAS
 * ============================================================================
 * 
 * 1. VALIDACIÓN DE CORREO ELECTRÓNICO:
 *    Expresión: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
 * 
 *    Explicación parte por parte:
 *    - ^ = inicio de la cadena
 *    - [a-zA-Z0-9._%+-]+ = uno o más caracteres que pueden ser:
 *      * letras minúsculas (a-z)
 *      * letras mayúsculas (A-Z)
 *      * números (0-9)
 *      * caracteres especiales: . _ % + -
 *    - @ = símbolo arroba obligatorio (el @ del correo)
 *    - [a-zA-Z0-9.-]+ = uno o más caracteres para el dominio:
 *      * letras, números, puntos y guiones
 *      * Ejemplo: gmail, hotmail, umsa
 *    - \. = punto obligatorio (el . antes del com, es, etc.)
 *    - [a-zA-Z]{2,} = mínimo 2 letras para la extensión
 *      * Ejemplos: com, es, edu, bo
 *    - $ = fin de la cadena
 * 
 *    Ejemplos válidos:
 *    ✓ juan@gmail.com
 *    ✓ maria.lopez@umsa.edu.bo
 *    ✓ estudiante_123@hotmail.es
 * 
 *    Ejemplos NO válidos:
 *    ✗ juan@gmail (falta la extensión)
 *    ✗ juangmail.com (falta el @)
 *    ✗ @gmail.com (falta el nombre)
 * 
 * ----------------------------------------------------------------------------
 * 
 * 2. VALIDACIÓN DE NOMBRE COMPLETO:
 *    Expresión: /^[A-Za-zÁÉÍÓÚÑáéíóúñ ]+$/
 * 
 *    Explicación:
 *    - ^ = inicio de la cadena
 *    - [A-Za-zÁÉÍÓÚÑáéíóúñ ]+ = uno o más caracteres que pueden ser:
 *      * Letras mayúsculas (A-Z)
 *      * Letras minúsculas (a-z)
 *      * Letras con tilde (Á, É, Í, Ó, Ú, á, é, í, ó, ú)
 *      * Letra Ñ y ñ
 *      * Espacios en blanco
 *    - $ = fin de la cadena
 * 
 *    Ejemplos válidos:
 *    ✓ Juan Pérez
 *    ✓ María José López
 *    ✓ José Ángel Mamani
 * 
 *    Ejemplos NO válidos:
 *    ✗ Juan123 (contiene números)
 *    ✗ Juan@Pérez (contiene símbolos)
 *    ✗ Juan_Pérez (contiene guión bajo)
 * 
 * ----------------------------------------------------------------------------
 * 
 * 3. VALIDACIÓN DE CONTRASEÑA SEGURA:
 *    Expresión: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{6,}$/
 * 
 *    Explicación (esta es la más compleja):
 *    - ^ = inicio de la cadena
 *    - (?=.*[a-z]) = debe contener AL MENOS una letra minúscula
 *      * El (?=...) se llama "lookahead positivo"
 *      * .* significa "cualquier carácter, cero o más veces"
 *      * [a-z] es una letra minúscula
 *    - (?=.*[A-Z]) = debe contener AL MENOS una letra MAYÚSCULA
 *    - (?=.*\d) = debe contener AL MENOS un dígito (número)
 *      * \d representa cualquier número del 0 al 9
 *    - (?=.*[\W_]) = debe contener AL MENOS un símbolo especial
 *      * \W representa caracteres NO alfanuméricos
 *      * Ejemplos: ! @ # $ % & * ( ) - + =
 *    - .{6,} = la contraseña debe tener MÍNIMO 6 caracteres
 *    - $ = fin de la cadena
 * 
 *    Ejemplos válidos:
 *    ✓ Pass123!
 *    ✓ MiClave@2024
 *    ✓ Umsa#2024
 * 
 *    Ejemplos NO válidos:
 *    ✗ pass123! (falta mayúscula)
 *    ✗ PASS123! (falta minúscula)
 *    ✗ Password (falta número y símbolo)
 *    ✗ Pass1! (solo 6 caracteres pero podría ser válido si quitas el mínimo)
 * 
 * ----------------------------------------------------------------------------
 * 
 * 4. VALIDACIÓN DE NÚMERO DE CELULAR:
 *    Expresión: /^[0-9]{7,12}$/
 * 
 *    Explicación:
 *    - ^ = inicio de la cadena
 *    - [0-9]{7,12} = entre 7 y 12 dígitos numéricos
 *      * [0-9] = cualquier número del 0 al 9
 *      * {7,12} = mínimo 7 caracteres, máximo 12
 *    - $ = fin de la cadena
 * 
 *    Ejemplos válidos:
 *    ✓ 12345678 (8 dígitos)
 *    ✓ 71234567 (8 dígitos - Bolivia)
 *    ✓ 591712345678 (12 dígitos con código de país)
 * 
 *    Ejemplos NO válidos:
 *    ✗ 123456 (solo 6 dígitos, mínimo son 7)
 *    ✗ 1234567890123 (13 dígitos, máximo son 12)
 *    ✗ 7123-4567 (contiene guión)
 * 
 * ============================================================================
 * SISTEMA DE BLOQUEO DE CUENTA
 * ============================================================================
 * 
 * CÓMO FUNCIONA:
 * 
 * 1. Cada usuario tiene un campo "intentos" que empieza en 0
 * 2. Cada usuario tiene un campo "bloqueado" que empieza en false
 * 
 * 3. Cuando el usuario intenta iniciar sesión:
 *    a) Si la contraseña es CORRECTA:
 *       - Se reinicia intentos = 0
 *       - Se muestra mensaje de bienvenida
 *    
 *    b) Si la contraseña es INCORRECTA:
 *       - Se suma 1 al contador de intentos
 *       - Se muestra cuántos intentos lleva (ej: "Intentos: 2/3")
 *    
 *    c) Si llega a 3 intentos fallidos:
 *       - Se cambia bloqueado = true
 *       - Se muestra mensaje: "Cuenta bloqueada por intentos fallidos"
 *       - Se muestra el enlace "Recuperar contraseña"
 *       - Ya NO puede iniciar sesión hasta recuperar contraseña
 * 
 * 4. Para desbloquear la cuenta:
 *    - El usuario debe ir a "Recuperar contraseña"
 *    - Ingresar su correo y una nueva contraseña
 *    - El sistema automáticamente:
 *      * Cambia la contraseña
 *      * Reinicia intentos = 0
 *      * Cambia bloqueado = false
 * 
 * ESTRUCTURA DE DATOS DE UN USUARIO:
 * {
 *   nombre: "Juan Pérez",
 *   correo: "juan@ejemplo.com",
 *   movil: "71234567",
 *   password: "Pass123!",
 *   intentos: 0,          ← Este contador aumenta con cada error
 *   bloqueado: false      ← Cambia a true cuando intentos >= 3
 * }
 * 
 * ============================================================================
 * ALMACENAMIENTO DE DATOS (LocalStorage)
 * ============================================================================
 * 
 * El sistema usa localStorage para guardar los datos de los usuarios.
 * 
 * ¿Qué es localStorage?
 * - Es una forma de guardar datos en el navegador
 * - Los datos quedan guardados incluso si cierras el navegador
 * - Los datos se guardan como texto (JSON)
 * 
 * COMANDOS PRINCIPALES:
 * 
 * 1. GUARDAR datos:
 *    localStorage.setItem('usuarios', JSON.stringify(usuarios));
 *    - 'usuarios' es el nombre de la variable
 *    - JSON.stringify() convierte el array a texto
 * 
 * 2. OBTENER datos:
 *    var usuariosGuardados = localStorage.getItem('usuarios');
 *    var usuarios = JSON.parse(usuariosGuardados);
 *    - getItem() obtiene el texto guardado
 *    - JSON.parse() convierte el texto de vuelta a array
 * 
 * 3. BORRAR datos (para pruebas):
 *    localStorage.removeItem('usuarios');
 *    - Esto borra todos los usuarios guardados
 *    - Útil para empezar de cero en las pruebas
 * 
 * ============================================================================
 * FLUJO DEL SISTEMA
 * ============================================================================
 * 
 * REGISTRO:
 * 1. Usuario llena el formulario
 * 2. Se valida cada campo con expresiones regulares
 * 3. Si todo está correcto, se crea el objeto usuario
 * 4. Se agrega al array de usuarios
 * 5. Se guarda en localStorage
 * 6. Se redirige al login
 * 
 * LOGIN:
 * 1. Usuario ingresa correo y contraseña
 * 2. Se busca el usuario en localStorage
 * 3. Se verifica si está bloqueado
 * 4. Si no está bloqueado, se compara la contraseña
 * 5. Si es correcta: mensaje de bienvenida
 * 6. Si es incorrecta: se suma 1 a intentos
 * 7. Si intentos >= 3: se bloquea la cuenta
 * 
 * RECUPERACIÓN:
 * 1. Usuario ingresa su correo
 * 2. Usuario ingresa nueva contraseña
 * 3. Se valida la nueva contraseña con regex
 * 4. Se busca el usuario en localStorage
 * 5. Se actualiza la contraseña
 * 6. Se reinicia intentos = 0
 * 7. Se desbloquea la cuenta (bloqueado = false)
 * 8. Se guarda en localStorage
 * 9. Se redirige al login
 * 
 * ============================================================================
 * ESTRUCTURA DEL CÓDIGO
 * ============================================================================
 * 
 * El código JavaScript está distribuido en los archivos HTML porque:
 * 1. Es más fácil de entender para estudiantes de primer semestre
 * 2. Todo el código relacionado está en el mismo archivo
 * 3. No necesitas buscar funciones en diferentes archivos
 * 
 * ARCHIVOS DEL PROYECTO:
 * 
 * html/
 * ├── index.html      → Login (inicio de sesión)
 * ├── registro.html   → Crear cuenta nueva
 * └── recuperar.html  → Recuperar contraseña
 * 
 * css/
 * └── estilos.css     → Estilos de todas las páginas
 * 
 * js/
 * └── script.js       → Este archivo (documentación)
 * 
 * ============================================================================
 * CONSEJOS PARA ENTENDER EL CÓDIGO
 * ============================================================================
 * 
 * 1. Las expresiones regulares se ven complicadas pero:
 *    - Lee cada parte por separado
 *    - Prueba con ejemplos en https://regex101.com
 * 
 * 2. El localStorage es como una base de datos simple:
 *    - Pero en el navegador
 *    - Solo guarda texto
 *    - Por eso usamos JSON.stringify() y JSON.parse()
 * 
 * 3. El sistema de bloqueo es un contador simple:
 *    - Empieza en 0
 *    - Suma 1 cada vez que fallas
 *    - Al llegar a 3, bloquea
 * 
 * 4. Para probar todo el sistema:
 *    - Primero regístrate
 *    - Intenta hacer login con contraseña incorrecta 3 veces
 *    - Verás que se bloquea
 *    - Usa "Recuperar contraseña" para desbloquear
 * 
 * ============================================================================
 * FIN DE LA DOCUMENTACIÓN
 * ============================================================================
 */

// Esta función no hace nada, pero mantiene el archivo válido
// Todo el código JavaScript funcional está en cada archivo HTML
function iniciarSistema() {
    console.log('Sistema de autenticación UMSA - Primer Semestre');
    console.log('Lee los comentarios en este archivo para entender el código');
}