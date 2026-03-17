/* ═══════════════════════════════════════════════════
   quiz.js — Node.js Quiz (50 preguntas)
═══════════════════════════════════════════════════ */

'use strict';

/* ───────────────────────────────────────
   BANCO DE PREGUNTAS
─────────────────────────────────────── */
const QUESTIONS = [

  /* ══════════════════════════════
     NIVEL FÁCIL (1–12)
  ══════════════════════════════ */
  {
    level: 'easy',
    text: '¿Qué es Node.js?',
    options: [
      'Un framework de JavaScript para el navegador',
      'Un entorno de ejecución de JavaScript del lado del servidor basado en V8',
      'Un lenguaje de programación distinto a JavaScript',
      'Una base de datos NoSQL'
    ],
    correct: 1,
    feedback: 'Node.js es un entorno de ejecución que permite correr JavaScript fuera del navegador, usando el motor V8 de Google Chrome.'
  },
  {
    level: 'easy',
    text: '¿Qué comando se usa para ejecutar un archivo llamado `app.js` con Node.js?',
    options: ['node run app.js', 'node app.js', 'npm app.js', 'run app.js'],
    correct: 1,
    feedback: 'El comando `node app.js` ejecuta el archivo con el intérprete de Node.js instalado en el sistema.'
  },
  {
    level: 'easy',
    text: '¿Para qué sirve `npm`?',
    options: [
      'Para compilar TypeScript a JavaScript',
      'Para gestionar paquetes y dependencias del proyecto',
      'Para ejecutar tests automáticamente',
      'Para desplegar aplicaciones en la nube'
    ],
    correct: 1,
    feedback: 'NPM (Node Package Manager) es el gestor de paquetes oficial de Node.js. Permite instalar, actualizar y gestionar dependencias.'
  },
  {
    level: 'easy',
    text: '¿Qué archivo almacena las dependencias y metadatos de un proyecto Node.js?',
    options: ['node.config.js', 'package.json', '.npmrc', 'node_modules.json'],
    correct: 1,
    feedback: '`package.json` almacena el nombre, versión, scripts, dependencias y configuración del proyecto Node.js.'
  },
  {
    level: 'easy',
    text: '¿Cómo se importa el módulo nativo `fs` en Node.js (CommonJS)?',
    options: [
      'import fs from "fs"',
      'const fs = require("fs")',
      'include("fs")',
      'use("fs")'
    ],
    correct: 1,
    feedback: 'En CommonJS (el sistema de módulos por defecto de Node.js), se usa `require()` para importar módulos. `import` es sintaxis ES Modules.'
  },
  {
    level: 'easy',
    text: '¿Qué es `node_modules`?',
    options: [
      'Una variable global de Node.js',
      'La carpeta donde npm instala las dependencias del proyecto',
      'Un archivo de configuración de Node.js',
      'Un módulo nativo para manejar rutas'
    ],
    correct: 1,
    feedback: '`node_modules` es la carpeta creada por npm al ejecutar `npm install`. Contiene todos los paquetes instalados del proyecto.'
  },
  {
    level: 'easy',
    text: '¿Cuál es el objeto global en Node.js equivalente a `window` en el navegador?',
    options: ['document', 'window', 'global', 'process'],
    correct: 2,
    feedback: 'En Node.js el objeto global es `global`. No existe `window` ni `document`, ya que no hay DOM en el servidor.'
  },
  {
    level: 'easy',
    text: '¿Qué hace `console.log()` en Node.js?',
    options: [
      'Escribe en un archivo de log',
      'Imprime en la salida estándar (stdout) del proceso',
      'Envía un mensaje al navegador',
      'Registra errores en el sistema operativo'
    ],
    correct: 1,
    feedback: '`console.log()` escribe en stdout. En Node.js esto suele ser la terminal. Para errores existe `console.error()` que escribe en stderr.'
  },
  {
    level: 'easy',
    text: '¿Qué comando instala una dependencia y la guarda en `package.json`?',
    options: ['npm get express', 'npm add express', 'npm install express', 'npm load express'],
    correct: 2,
    feedback: '`npm install express` instala el paquete y lo agrega automáticamente a `dependencies` en `package.json`.'
  },
  {
    level: 'easy',
    text: '¿Qué módulo nativo de Node.js se usa para trabajar con rutas de archivos?',
    options: ['url', 'path', 'fs', 'os'],
    correct: 1,
    feedback: 'El módulo `path` provee utilidades para trabajar con rutas de archivos y directorios, como `path.join()` y `path.resolve()`.'
  },
  {
    level: 'easy',
    text: '¿Qué es `__dirname` en Node.js?',
    options: [
      'El nombre del directorio actual del sistema operativo',
      'La ruta absoluta del directorio donde está el archivo en ejecución',
      'Una variable que almacena el nombre del proyecto',
      'El directorio de instalación de Node.js'
    ],
    correct: 1,
    feedback: '`__dirname` es una variable global de Node.js que contiene la ruta absoluta del directorio del archivo que se está ejecutando actualmente.'
  },
  {
    level: 'easy',
    text: '¿Qué hace `npm init -y`?',
    options: [
      'Inicia el servidor Node.js',
      'Crea un package.json con valores por defecto sin preguntar nada',
      'Instala todas las dependencias del proyecto',
      'Ejecuta los tests del proyecto'
    ],
    correct: 1,
    feedback: '`npm init -y` genera un `package.json` con valores predeterminados (nombre, versión, etc.) sin hacer preguntas interactivas.'
  },

  /* ══════════════════════════════
     NIVEL MEDIO (13–28)
  ══════════════════════════════ */
  {
    level: 'medium',
    text: '¿Qué diferencia hay entre `dependencies` y `devDependencies` en package.json?',
    options: [
      'No hay diferencia, son lo mismo',
      '`dependencies` son necesarias en producción; `devDependencies` solo en desarrollo (tests, linters, etc.)',
      '`devDependencies` se instalan globalmente; `dependencies` solo localmente',
      '`dependencies` son módulos nativos; `devDependencies` son paquetes npm'
    ],
    correct: 1,
    feedback: '`dependencies` se instalan siempre. `devDependencies` (instaladas con `--save-dev`) solo en entornos de desarrollo; no se incluyen en builds de producción.'
  },
  {
    level: 'medium',
    text: '¿Qué es el Event Loop en Node.js?',
    options: [
      'Un bucle que procesa solicitudes HTTP en paralelo usando múltiples hilos',
      'El mecanismo que permite a Node.js manejar operaciones asíncronas en un solo hilo mediante callbacks y la cola de eventos',
      'Un sistema de logging de eventos del servidor',
      'Una librería para gestionar eventos del sistema operativo'
    ],
    correct: 1,
    feedback: 'El Event Loop es el núcleo de Node.js: permite manejar miles de conexiones concurrentes en un solo hilo, delegando I/O a libuv y procesando callbacks cuando terminan.'
  },
  {
    level: 'medium',
    text: '¿Qué hace este código?',
    code: `const fs = require('fs');\nfs.readFile('./data.txt', 'utf8', (err, data) => {\n  if (err) throw err;\n  console.log(data);\n});`,
    options: [
      'Lee un archivo de forma síncrona y bloquea el proceso',
      'Lee un archivo de forma asíncrona sin bloquear el Event Loop',
      'Crea un archivo nuevo llamado data.txt',
      'Lanza un error porque falta await'
    ],
    correct: 1,
    feedback: '`fs.readFile` es asíncrona: no bloquea el Event Loop. Cuando termina la lectura del disco, llama al callback con `(err, data)`.'
  },
  {
    level: 'medium',
    text: '¿Cuál es la diferencia entre `require()` y `import`?',
    options: [
      'Son idénticos, solo cambia la sintaxis',
      '`require()` es CommonJS (síncrono, dinámico); `import` es ES Modules (estático, puede ser async con top-level await)',
      '`import` es más antiguo y lento que `require()`',
      '`require()` solo funciona con módulos nativos de Node.js'
    ],
    correct: 1,
    feedback: '`require()` (CommonJS) es síncrono y resuelve en runtime. `import` (ESM) es estático y se analiza antes de ejecutar, permitiendo tree-shaking y top-level await.'
  },
  {
    level: 'medium',
    text: '¿Qué es Express.js?',
    options: [
      'El servidor HTTP nativo de Node.js',
      'Un framework minimalista para construir servidores web y APIs con Node.js',
      'Una base de datos para Node.js',
      'Un gestor de procesos para producción'
    ],
    correct: 1,
    feedback: 'Express es el framework web más popular de Node.js. Simplifica la creación de servidores HTTP, rutas, middlewares y APIs REST.'
  },
  {
    level: 'medium',
    text: '¿Qué es un middleware en Express?',
    options: [
      'Una ruta especial para manejar errores 404',
      'Una función que tiene acceso a req, res y next, y puede modificar la solicitud/respuesta o pasar al siguiente middleware',
      'Una base de datos intermedia entre el cliente y el servidor',
      'Un módulo de seguridad integrado en Express'
    ],
    correct: 1,
    feedback: 'Un middleware es `(req, res, next) => {}`. Puede leer/modificar req/res, ejecutar código y llamar `next()` para continuar la cadena o terminar la respuesta.'
  },
  {
    level: 'medium',
    text: '¿Qué hace `process.env`?',
    options: [
      'Ejecuta un proceso del sistema operativo',
      'Devuelve un objeto con las variables de entorno del sistema',
      'Configura el entorno de Node.js globalmente',
      'Lista todos los procesos activos del servidor'
    ],
    correct: 1,
    feedback: '`process.env` es un objeto con las variables de entorno. Se usa para configuración sensible como `process.env.PORT` o `process.env.DATABASE_URL`.'
  },
  {
    level: 'medium',
    text: '¿Qué imprime este código?',
    code: `console.log('1');\nsetTimeout(() => console.log('2'), 0);\nPromise.resolve().then(() => console.log('3'));\nconsole.log('4');`,
    options: ['1 2 3 4', '1 4 3 2', '1 4 2 3', '4 1 3 2'],
    correct: 1,
    feedback: 'Síncronos primero: 1, 4. Luego microtasks (Promise): 3. Luego macrotasks (setTimeout): 2. Resultado: 1 4 3 2.'
  },
  {
    level: 'medium',
    text: '¿Qué es `npm run` y para qué sirven los scripts en package.json?',
    options: [
      'Para ejecutar archivos JavaScript directamente',
      'Para definir y ejecutar comandos personalizados como `start`, `test`, `build`, etc.',
      'Para instalar paquetes de forma automática',
      'Para publicar el paquete en el registro de npm'
    ],
    correct: 1,
    feedback: 'Los scripts en `package.json` permiten definir comandos: `npm start`, `npm test`, `npm run build`. Son atajos que ejecutan cualquier comando de terminal.'
  },
  {
    level: 'medium',
    text: '¿Cuál es la diferencia entre `fs.readFile` y `fs.readFileSync`?',
    options: [
      'No hay diferencia, son alias',
      '`readFile` es asíncrona (no bloquea); `readFileSync` es síncrona (bloquea el Event Loop hasta terminar)',
      '`readFileSync` es más rápida en todos los casos',
      '`readFile` solo funciona con archivos pequeños'
    ],
    correct: 1,
    feedback: '`readFileSync` bloquea el Event Loop hasta que el archivo termina de leerse. En servidores de producción se debe usar `readFile` (asíncrona) para no degradar el rendimiento.'
  },
  {
    level: 'medium',
    text: '¿Qué es un Stream en Node.js?',
    options: [
      'Un tipo de variable para datos en tiempo real',
      'Una interfaz para leer/escribir datos de forma continua y eficiente sin cargar todo en memoria',
      'Una función especial de Node.js para conexiones WebSocket',
      'Un módulo de Node.js para trabajar con JSON'
    ],
    correct: 1,
    feedback: 'Los Streams permiten procesar datos en chunks. Son ideales para archivos grandes, red, etc. Tipos: Readable, Writable, Duplex y Transform.'
  },
  {
    level: 'medium',
    text: '¿Qué hace `module.exports` en Node.js?',
    options: [
      'Importa módulos externos del registro npm',
      'Define qué valores, funciones u objetos exporta el módulo actual para ser usados con `require()`',
      'Reemplaza el archivo package.json',
      'Ejecuta el módulo como un script independiente'
    ],
    correct: 1,
    feedback: '`module.exports` es el objeto que `require()` devuelve cuando se importa ese módulo. Puedes exportar funciones, objetos, clases, etc.'
  },
  {
    level: 'medium',
    text: '¿Para qué se usa el módulo `http` nativo de Node.js?',
    options: [
      'Para hacer peticiones HTTP desde el cliente',
      'Para crear servidores HTTP y manejar solicitudes y respuestas sin frameworks externos',
      'Para parsear URLs de forma automática',
      'Para gestionar cookies del navegador'
    ],
    correct: 1,
    feedback: 'El módulo `http` permite crear servidores HTTP con `http.createServer()`. Express y otros frameworks lo usan internamente.'
  },
  {
    level: 'medium',
    text: '¿Qué es `nodemon` y para qué se usa?',
    options: [
      'Un framework de testing para Node.js',
      'Una herramienta que reinicia automáticamente el servidor cuando detecta cambios en los archivos',
      'Un gestor de versiones de Node.js',
      'Un módulo para monitorear el uso de memoria'
    ],
    correct: 1,
    feedback: '`nodemon` observa los archivos del proyecto y reinicia automáticamente el proceso de Node.js cuando detecta cambios. Muy usado durante el desarrollo.'
  },
  {
    level: 'medium',
    text: '¿Qué devuelve `process.argv`?',
    options: [
      'Las variables de entorno del sistema',
      'Un array con los argumentos pasados al proceso al ejecutarlo desde la terminal',
      'La versión de Node.js instalada',
      'El nombre del archivo en ejecución'
    ],
    correct: 1,
    feedback: '`process.argv` es un array donde `[0]` es la ruta a node, `[1]` es la ruta del script, y `[2]` en adelante son los argumentos pasados por el usuario.'
  },
  {
    level: 'medium',
    text: '¿Cuál es la ventaja principal de usar `async/await` con operaciones de I/O en Node.js?',
    options: [
      'Hace el código más lento pero más seguro',
      'Permite escribir código asíncrono con sintaxis síncrona, haciendo el código más legible y fácil de manejar errores con try/catch',
      'Convierte las operaciones asíncronas en síncronas automáticamente',
      'Aumenta el número de hilos disponibles'
    ],
    correct: 1,
    feedback: '`async/await` es azúcar sintáctica sobre Promises. Permite escribir código asíncrono que parece síncrono, mejorando legibilidad y permitiendo manejo de errores con try/catch.'
  },

  /* ══════════════════════════════
     NIVEL DIFÍCIL (29–42)
  ══════════════════════════════ */
  {
    level: 'hard',
    text: '¿Qué son las fases del Event Loop en Node.js?',
    options: [
      'Sync → Async → Await → Resolve',
      'timers → pending callbacks → idle/prepare → poll → check → close callbacks',
      'request → middleware → handler → response',
      'microtask → macrotask → render → idle'
    ],
    correct: 1,
    feedback: 'El Event Loop de Node.js tiene 6 fases: timers (setTimeout/setInterval), pending callbacks, idle/prepare, poll (I/O), check (setImmediate) y close callbacks.'
  },
  {
    level: 'hard',
    text: '¿Cuál es la diferencia entre `setImmediate()` y `setTimeout(() => {}, 0)`?',
    options: [
      'Son idénticos en comportamiento',
      '`setImmediate` se ejecuta en la fase check del Event Loop (después del poll); `setTimeout(0)` en la fase timers (antes del poll)',
      '`setTimeout(0)` es siempre más rápido que `setImmediate`',
      '`setImmediate` solo funciona dentro de callbacks de I/O'
    ],
    correct: 1,
    feedback: 'Dentro de un callback de I/O, `setImmediate` siempre se ejecuta antes de `setTimeout(0)`. Fuera de I/O, el orden puede variar según el sistema.'
  },
  {
    level: 'hard',
    text: '¿Qué es libuv y cuál es su rol en Node.js?',
    options: [
      'Es el motor V8 que ejecuta JavaScript',
      'Es la librería C++ que provee el Event Loop, el thread pool y las operaciones I/O asíncronas a Node.js',
      'Es el framework HTTP nativo de Node.js',
      'Es el gestor de memoria de Node.js'
    ],
    correct: 1,
    feedback: 'libuv es la librería multiplataforma que provee el Event Loop y un thread pool para operaciones como I/O de archivos, DNS y criptografía, sin bloquear el hilo principal.'
  },
  {
    level: 'hard',
    text: '¿Qué hace este código y qué problema puede tener?',
    code: `app.get('/data', async (req, res) => {\n  const result = await db.query('SELECT * FROM users');\n  res.json(result);\n});`,
    options: [
      'Funciona perfectamente; no hay ningún problema',
      'Falta manejo de errores: si `db.query` lanza una excepción, Express no la captura y el servidor puede colgarse',
      'No se puede usar async/await en Express',
      'El problema es que `res.json` no funciona con datos de base de datos'
    ],
    correct: 1,
    feedback: 'Sin try/catch o un wrapper de errores, un error en `db.query` genera una Promise rechazada no capturada. En Express 4 esto deja la solicitud colgada; en Express 5 se maneja automáticamente.'
  },
  {
    level: 'hard',
    text: '¿Qué es el patrón "callback hell" y cómo se soluciona?',
    options: [
      'Un error de rendimiento causado por demasiados callbacks simultáneos',
      'El anidamiento profundo de callbacks que hace el código ilegible; se soluciona con Promises y async/await',
      'Un problema de memoria causado por closures en callbacks',
      'Un patrón de diseño recomendado para manejo de errores'
    ],
    correct: 1,
    feedback: 'Callback hell es el anidamiento excesivo de callbacks que genera código en forma de "pirámide". Se resuelve con Promises (`.then()`), async/await o librerías como `async.js`.'
  },
  {
    level: 'hard',
    text: '¿Qué es `cluster` en Node.js y para qué se usa?',
    options: [
      'Una base de datos distribuida integrada en Node.js',
      'Un módulo que permite crear múltiples procesos hijos (workers) que comparten el mismo puerto para aprovechar múltiples núcleos del CPU',
      'Un sistema de caché en memoria para Node.js',
      'Una herramienta de monitoreo de procesos'
    ],
    correct: 1,
    feedback: 'El módulo `cluster` permite crear un proceso maestro y múltiples workers que comparten el mismo puerto TCP. Cada worker corre en un núcleo del CPU, mejorando el rendimiento en máquinas multi-core.'
  },
  {
    level: 'hard',
    text: '¿Qué es un "memory leak" en Node.js y cómo puede ocurrir?',
    options: [
      'Cuando Node.js usa más de 512MB de RAM automáticamente',
      'Cuando referencias a objetos que ya no se necesitan no son liberadas por el garbage collector, causando que el consumo de memoria crezca indefinidamente',
      'Un error de compilación del motor V8',
      'Cuando se abren demasiados archivos simultáneamente'
    ],
    correct: 1,
    feedback: 'Los memory leaks ocurren por: event listeners no eliminados, closures que retienen variables grandes, variables globales acumulativas, o cachés sin límite. Se detectan con herramientas como `--inspect` y Chrome DevTools.'
  },
  {
    level: 'hard',
    text: '¿Qué hace `pipe()` en los Streams de Node.js?',
    options: [
      'Crea un nuevo proceso hijo',
      'Conecta la salida de un Readable Stream a la entrada de un Writable Stream, manejando automáticamente el backpressure',
      'Comprime datos en formato gzip',
      'Serializa objetos JavaScript a Buffer'
    ],
    correct: 1,
    feedback: '`readable.pipe(writable)` conecta streams: los datos fluyen del readable al writable automáticamente. También gestiona el backpressure para no saturar el destino.'
  },
  {
    level: 'hard',
    text: '¿Qué es el "backpressure" en Node.js Streams?',
    options: [
      'Un error cuando el buffer de lectura está vacío',
      'La señal que indica que el consumidor no puede procesar datos tan rápido como el productor los genera, pausando el flujo para evitar saturar la memoria',
      'Una técnica de compresión de datos en tiempo real',
      'El proceso de reintentar solicitudes HTTP fallidas'
    ],
    correct: 1,
    feedback: 'Backpressure ocurre cuando el Writable no puede consumir datos tan rápido como el Readable los produce. Node.js pausa el readable automáticamente con `pipe()`, evitando overflow en memoria.'
  },
  {
    level: 'hard',
    text: '¿Cuál es la diferencia entre `process.nextTick()` y `Promise.resolve().then()`?',
    options: [
      'Son equivalentes en el Event Loop',
      '`process.nextTick` se ejecuta antes que las Promises (antes del fin de la operación actual); ambos son microtasks pero `nextTick` tiene mayor prioridad',
      '`process.nextTick` es una macrotask; Promise es microtask',
      '`process.nextTick` solo funciona en versiones antiguas de Node.js'
    ],
    correct: 1,
    feedback: '`process.nextTick` callbacks se procesan antes de que el Event Loop continúe a la siguiente fase, incluso antes de las Promises. Su cola se vacía completamente antes de procesar Promise microtasks.'
  },
  {
    level: 'hard',
    text: '¿Qué es PM2 y para qué se usa en producción?',
    options: [
      'Una versión mejorada de Node.js para servidores',
      'Un gestor de procesos para Node.js que permite reinicio automático, clustering, monitoreo y gestión de logs en producción',
      'Un framework de testing para Node.js',
      'Un proxy inverso para servidores Node.js'
    ],
    correct: 1,
    feedback: 'PM2 mantiene los procesos Node.js vivos en producción. Ofrece reinicio automático ante crashes, modo cluster, monitoreo de CPU/memoria, gestión de logs y cero downtime deploys.'
  },
  {
    level: 'hard',
    text: '¿Qué problema resuelve el archivo `.env` junto con el paquete `dotenv`?',
    options: [
      'Acelera el tiempo de inicio de Node.js',
      'Permite separar la configuración sensible (contraseñas, API keys) del código fuente, cargando variables de entorno desde un archivo local',
      'Reemplaza el package.json para gestión de dependencias',
      'Convierte archivos `.env` a JSON automáticamente'
    ],
    correct: 1,
    feedback: '`dotenv` carga variables desde `.env` a `process.env`. Esto evita hardcodear credenciales y permite distintas configuraciones por entorno (dev, staging, producción).'
  },
  {
    level: 'hard',
    text: '¿Qué hace `app.use(express.json())` en una aplicación Express?',
    options: [
      'Configura Express para devolver solo respuestas JSON',
      'Es un middleware que parsea el body de solicitudes con Content-Type application/json y lo deja disponible en `req.body`',
      'Serializa automáticamente todos los objetos de respuesta a JSON',
      'Habilita CORS para peticiones JSON'
    ],
    correct: 1,
    feedback: '`express.json()` es el middleware built-in de Express que parsea el cuerpo de la solicitud cuando viene como JSON, llenando `req.body` con el objeto parseado.'
  },
  {
    level: 'hard',
    text: '¿Qué son los Worker Threads en Node.js?',
    options: [
      'Los procesos hijos creados por el módulo `cluster`',
      'Hilos de JavaScript que permiten ejecutar código en paralelo real, útiles para tareas CPU-intensivas sin bloquear el hilo principal',
      'Los threads internos del thread pool de libuv para I/O',
      'Procesos separados de Node.js que se comunican por sockets'
    ],
    correct: 1,
    feedback: 'Worker Threads (`worker_threads`) permiten multi-threading real en Node.js. A diferencia de child_process, comparten memoria vía SharedArrayBuffer. Ideales para operaciones CPU-bound.'
  },

  /* ══════════════════════════════
     NIVEL EXPERTO (43–50)
  ══════════════════════════════ */
  {
    level: 'expert',
    text: '¿Cuál es el orden correcto de ejecución de este código?',
    code: `setImmediate(() => console.log('A'));\nprocess.nextTick(() => console.log('B'));\nPromise.resolve().then(() => console.log('C'));\nconsole.log('D');`,
    options: ['D A B C', 'D B C A', 'D C B A', 'B C D A'],
    correct: 1,
    feedback: 'Síncrono: D. Luego nextTick queue: B. Luego Promise microtasks: C. Luego check phase (setImmediate): A. Resultado: D B C A.'
  },
  {
    level: 'expert',
    text: '¿Qué es el "N+1 problem" en aplicaciones Node.js con bases de datos y cómo se soluciona?',
    options: [
      'Un error cuando se abren más de N+1 conexiones simultáneas a la DB',
      'El problema de ejecutar 1 query principal y luego N queries adicionales (una por cada resultado), resuelto con JOINs o DataLoader (batching)',
      'Un bug de Node.js al usar más de N+1 módulos',
      'El límite de N+1 solicitudes HTTP simultáneas de Node.js'
    ],
    correct: 1,
    feedback: 'El N+1 problem ocurre cuando, por ejemplo, se obtienen 100 usuarios y luego se hace 1 query por cada uno para sus posts (101 queries). Se resuelve con JOINs, eager loading, o DataLoader (batching + caching).'
  },
  {
    level: 'expert',
    text: '¿Qué es el patrón "Circuit Breaker" en microservicios con Node.js?',
    options: [
      'Un patrón para cortar la conexión cuando la base de datos falla',
      'Un patrón que detecta fallos repetidos en un servicio y "abre el circuito" para rechazar solicitudes inmediatamente sin intentar la operación fallida, protegiendo el sistema',
      'Un sistema de autenticación basado en tokens JWT',
      'Una técnica de rate limiting para APIs'
    ],
    correct: 1,
    feedback: 'El Circuit Breaker tiene 3 estados: cerrado (normal), abierto (falla detectada, rechaza solicitudes) y semi-abierto (prueba si el servicio se recuperó). Librerías: opossum, cockatiel.'
  },
  {
    level: 'expert',
    text: '¿Cómo funciona el garbage collector de V8 y cómo impacta en Node.js?',
    options: [
      'V8 usa conteo de referencias simple, liberando memoria cuando llega a 0',
      'V8 usa generational GC: divide el heap en "new space" (objetos jóvenes, GC frecuente/rápido) y "old space" (objetos longevos, GC menos frecuente/costoso). Las pausas del GC pueden afectar la latencia.',
      'Node.js gestiona la memoria manualmente sin GC automático',
      'V8 ejecuta el GC solo cuando el proceso está inactivo'
    ],
    correct: 1,
    feedback: 'V8 usa Generational GC. El Minor GC (Scavenge) limpia el new space rápidamente. El Major GC (Mark-Sweep-Compact) limpia el old space con pausas más largas. Las pausas del GC se reflejan en spikes de latencia en Node.js.'
  },
  {
    level: 'expert',
    text: '¿Qué es el módulo `AsyncLocalStorage` en Node.js y cuándo se usa?',
    options: [
      'Un módulo para almacenar datos en localStorage del navegador desde Node.js',
      'Una API que permite propagar contexto (como request ID, user info) de forma transparente a través de operaciones asíncronas sin pasarlo explícitamente como parámetro',
      'Un sistema de caché asíncrono persistente en disco',
      'Una alternativa asíncrona a `fs.readFileSync`'
    ],
    correct: 1,
    feedback: '`AsyncLocalStorage` (basado en AsyncHooks) mantiene un contexto por "cadena asíncrona". Muy usado para tracing distribuido, logging con request ID o sesiones sin pasar contexto manualmente por toda la cadena de llamadas.'
  },
  {
    level: 'expert',
    text: '¿Cuál es la diferencia entre `child_process.fork()`, `spawn()` y `exec()` en Node.js?',
    options: [
      'Son idénticos; solo cambia la API',
      '`fork()` crea un proceso Node.js hijo con canal IPC; `spawn()` lanza cualquier proceso con streams de I/O; `exec()` lanza un proceso en un shell y bufferiza la salida completa',
      '`exec()` es más eficiente que `spawn()` para todos los casos',
      '`fork()` es el único que puede comunicarse con el proceso padre'
    ],
    correct: 1,
    feedback: '`fork` es para procesos Node.js con IPC. `spawn` es para cualquier comando con streaming (ideal para datos grandes). `exec` usa un shell y bufferiza toda la salida (no usar para outputs grandes).'
  },
  {
    level: 'expert',
    text: '¿Qué son los "Diagnostics Channels" (`diagnostics_channel`) en Node.js?',
    options: [
      'Un sistema de logging de errores del motor V8',
      'Una API pub/sub de bajo overhead que permite publicar y suscribirse a eventos de instrumentación sin impactar el rendimiento, usada para APM y tracing',
      'Un módulo para diagnosticar memory leaks automáticamente',
      'Una interfaz para acceder a los logs del sistema operativo'
    ],
    correct: 1,
    feedback: '`diagnostics_channel` (Node 15+) es una API de bajo costo para instrumentación. Módulos como `undici` y bases de datos publican eventos (query ejecutada, HTTP request, etc.) que herramientas APM consumen sin monkey-patching.'
  },
  {
    level: 'expert',
    text: '¿Qué es "Corepack" en el ecosistema de Node.js?',
    options: [
      'Una versión reducida de Node.js para dispositivos embebidos',
      'Una herramienta incluida en Node.js que gestiona versiones de package managers (npm, yarn, pnpm) según el campo `packageManager` en package.json, sin instalación manual',
      'Un bundler de módulos nativo de Node.js',
      'Un módulo para comprimir el código fuente de Node.js'
    ],
    correct: 1,
    feedback: 'Corepack (incluido desde Node 16.9) actúa como proxy para gestores de paquetes. Al definir `"packageManager": "pnpm@8.0.0"` en package.json, Corepack asegura que todos usen esa versión exacta automáticamente.'
  }
];

/* ───────────────────────────────────────
   ESTADO
─────────────────────────────────────── */
let current  = 0;
let score    = 0;
let answered = false;

/* ───────────────────────────────────────
   ELEMENTOS DEL DOM
─────────────────────────────────────── */
const $  = (id) => document.getElementById(id);
const el = {
  startScreen:  $('start-screen'),
  quizScreen:   $('quiz-screen'),
  resultScreen: $('result-screen'),
  btnStart:     $('btn-start'),
  btnNext:      $('btn-next'),
  btnNextLabel: $('btn-next-label'),
  btnRetry:     $('btn-retry'),
  btnHome:      $('btn-home'),
  qNum:         $('q-num'),
  qIndex:       $('q-index'),
  qBadge:       $('q-badge'),
  qText:        $('q-text'),
  qCode:        $('q-code'),
  qCard:        $('q-card'),
  options:      $('options'),
  feedback:     $('feedback'),
  progressFill: $('progress-fill'),
  scoreLive:    $('score-live'),
  finalScore:   $('final-score'),
  finalRank:    $('final-rank'),
  finalDesc:    $('final-desc'),
  statOk:       $('stat-ok'),
  statKo:       $('stat-ko'),
  statPct:      $('stat-pct'),
};

/* ───────────────────────────────────────
   PANTALLA ACTIVA
─────────────────────────────────────── */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    s.style.display = 'none';
  });
  const target = document.getElementById(id);
  target.style.display = 'flex';
  requestAnimationFrame(() => target.classList.add('active'));
}

/* ───────────────────────────────────────
   INICIO
─────────────────────────────────────── */
function startQuiz() {
  current  = 0;
  score    = 0;
  answered = false;
  showScreen('quiz-screen');
  renderQuestion();
}

/* ───────────────────────────────────────
   RENDER PREGUNTA
─────────────────────────────────────── */
const LEVEL_LABEL = { easy: 'Fácil', medium: 'Medio', hard: 'Difícil', expert: 'Experto' };
const KEYS = ['A', 'B', 'C', 'D'];

function renderQuestion() {
  const q = QUESTIONS[current];
  answered = false;

  el.qNum.textContent = current + 1;
  el.progressFill.style.width = `${(current / QUESTIONS.length) * 100}%`;
  el.scoreLive.textContent = score;

  el.qCard.className = `q-card ${q.level}`;
  el.qIndex.textContent = `Pregunta ${current + 1}`;
  el.qBadge.textContent = LEVEL_LABEL[q.level];
  el.qBadge.className   = `q-badge ${q.level}`;
  el.qText.textContent  = q.text;

  if (q.code) {
    el.qCode.textContent  = q.code;
    el.qCode.style.display = 'block';
  } else {
    el.qCode.style.display = 'none';
  }

  el.options.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';
    btn.innerHTML = `<span class="opt-key">${KEYS[i]}</span>${opt}`;
    btn.addEventListener('click', () => selectAnswer(i));
    el.options.appendChild(btn);
  });

  el.feedback.className   = 'feedback';
  el.feedback.textContent = '';
  el.btnNext.style.display = 'none';

  el.qCard.style.animation = 'none';
  void el.qCard.offsetWidth;
  el.qCard.style.animation = 'fadeUp .35s ease both';
}

/* ───────────────────────────────────────
   SELECCIONAR RESPUESTA
─────────────────────────────────────── */
function selectAnswer(idx) {
  if (answered) return;
  answered = true;

  const q    = QUESTIONS[current];
  const btns = el.options.querySelectorAll('.opt-btn');
  btns.forEach(b => (b.disabled = true));

  const isCorrect = idx === q.correct;
  btns[idx].classList.add(isCorrect ? 'correct' : 'wrong');
  if (!isCorrect) btns[q.correct].classList.add('correct');

  const icon = isCorrect ? '✓ Correcto — ' : '✗ Incorrecto — ';
  el.feedback.textContent = icon + q.feedback;
  el.feedback.className   = `feedback show ${isCorrect ? 'correct' : 'wrong'}`;

  if (isCorrect) {
    score++;
    el.scoreLive.textContent = score;
  } else {
    el.qCard.classList.add('shake');
    el.qCard.addEventListener('animationend', () => el.qCard.classList.remove('shake'), { once: true });
  }

  el.btnNextLabel.textContent = current === QUESTIONS.length - 1 ? 'Ver resultados' : 'Siguiente';
  el.btnNext.style.display = 'flex';
}

/* ───────────────────────────────────────
   SIGUIENTE PREGUNTA
─────────────────────────────────────── */
function nextQuestion() {
  current++;
  if (current >= QUESTIONS.length) showResults();
  else renderQuestion();
}

/* ───────────────────────────────────────
   RESULTADOS
─────────────────────────────────────── */
function showResults() {
  showScreen('result-screen');
  el.progressFill.style.width = '100%';

  el.finalScore.textContent = score;
  el.statOk.textContent  = score;
  el.statKo.textContent  = QUESTIONS.length - score;
  el.statPct.textContent = Math.round((score / QUESTIONS.length) * 100) + '%';

  let rank, desc;
  if (score >= 45) {
    rank = '🏆 Node.js Expert';
    desc = '¡Dominas Node.js a nivel profesional! Conoces el Event Loop, Streams, Workers y el ecosistema en profundidad.';
  } else if (score >= 35) {
    rank = '🔥 Node.js Avanzado';
    desc = 'Tienes un sólido conocimiento del entorno. Solo necesitas profundizar en temas de rendimiento y arquitectura.';
  } else if (score >= 22) {
    rank = '⚡ Node.js Intermedio';
    desc = 'Buen progreso. Tienes las bases bien establecidas, pero hay conceptos de async y producción que vale reforzar.';
  } else if (score >= 12) {
    rank = '📚 Node.js Principiante';
    desc = 'Vas por buen camino. Refuerza módulos nativos, async/await y el módulo http para dar el siguiente paso.';
  } else {
    rank = '🌱 Node.js Novato';
    desc = 'Todo experto empezó desde cero. Estudia qué es Node.js, cómo funciona npm y los módulos nativos básicos.';
  }

  el.finalRank.textContent = rank;
  el.finalDesc.textContent = desc;
}

/* ───────────────────────────────────────
   EVENTOS
─────────────────────────────────────── */
el.btnStart.addEventListener('click', startQuiz);
el.btnNext.addEventListener('click',  nextQuestion);
el.btnRetry.addEventListener('click', startQuiz);
el.btnHome.addEventListener('click',  () => showScreen('start-screen'));

/* ───────────────────────────────────────
   ATAJOS DE TECLADO
─────────────────────────────────────── */
document.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase();
  const keyMap = { A: 0, B: 1, C: 2, D: 3, '1': 0, '2': 1, '3': 2, '4': 3 };

  if (key in keyMap && !answered && el.quizScreen.classList.contains('active')) {
    selectAnswer(keyMap[key]);
    return;
  }
  if ((key === 'ENTER' || e.code === 'Space') && answered && el.btnNext.style.display !== 'none') {
    e.preventDefault();
    nextQuestion();
  }
});