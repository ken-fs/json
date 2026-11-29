import { Metadata } from "next";
import { wikiMetadata, type WikiMetaInput } from '@/lib/wikiMeta';
import WikiJsonLd from '@/components/WikiJsonLd';
import WikiTranslations from '@/components/WikiTranslations';
import Header from "@/components/Header";
import Link from "next/link";
import { ArrowLeftIcon, CodeBracketIcon, CheckCircleIcon, ExclamationTriangleIcon, LightBulbIcon } from "@heroicons/react/24/outline";

const META: WikiMetaInput = {
  locale: 'es',
  slug: 'json-api-best-practices',
  title: 'Mejores Prácticas para API JSON: Diseño RESTful',
  description: 'Convenciones de nomenclatura, códigos de estado, forma de los errores y paginación en APIs JSON, con el razonamiento detrás de cada decisión.',
  keywords: 'API JSON,API RESTful,diseño API,mejores prácticas,estándares API,REST API',
  socialTitle: 'Mejores Prácticas para API JSON',
  section: 'Diseño de API',
  publishedTime: '2025-01-15',
  modifiedTime: '2026-11-29',
};

export const metadata: Metadata = wikiMetadata(META);

export default function JSONAPIBestPracticesSpanishPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <WikiJsonLd {...META} />
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-4 mb-6">
            <Link href="/wiki/es/" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Volver a la Base de Conocimiento
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
              Volver a Herramientas JSON
            </Link>
          </div>

          <header className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <CodeBracketIcon className="w-10 h-10 mr-4 text-green-600" />
              Mejores Prácticas para API JSON
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              Guía completa para diseñar APIs JSON de alta calidad, fáciles de mantener y amigables para el usuario
            </p>
          </header>

          <nav className="bg-white dark:bg-gray-800 rounded-lg p-6 mb-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <CodeBracketIcon className="w-5 h-5 mr-2" />
              Índice
            </h2>
            <ul className="space-y-2 text-sm">
              <li><a href="#api-design-principles" className="text-blue-600 dark:text-blue-400 hover:underline">Principios de diseño RESTful</a></li>
              <li><a href="#naming-conventions" className="text-blue-600 dark:text-blue-400 hover:underline">Convenciones de nomenclatura en URLs y JSON</a></li>
              <li><a href="#http-methods" className="text-blue-600 dark:text-blue-400 hover:underline">Métodos HTTP e idempotencia</a></li>
              <li><a href="#status-codes" className="text-blue-600 dark:text-blue-400 hover:underline">Códigos de estado HTTP</a></li>
              <li><a href="#error-handling" className="text-blue-600 dark:text-blue-400 hover:underline">Formato uniforme de errores</a></li>
              <li><a href="#pagination" className="text-blue-600 dark:text-blue-400 hover:underline">Paginación, filtros y ordenación</a></li>
              <li><a href="#versioning" className="text-blue-600 dark:text-blue-400 hover:underline">Versionado y compatibilidad hacia atrás</a></li>
              <li><a href="#security-performance" className="text-blue-600 dark:text-blue-400 hover:underline">Rendimiento y seguridad</a></li>
            </ul>
          </nav>

          <article className="prose prose-lg max-w-none dark:prose-invert">

            <section id="api-design-principles" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <LightBulbIcon className="w-8 h-8 mr-3 text-yellow-600" />
                Principios de diseño RESTful
              </h2>

              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Una API JSON bien diseñada se entiende casi sin leer la documentación. Cuando los endpoints siguen las mismas reglas de principio a fin, quien integra la API puede predecir cómo funciona cada ruta nueva a partir de la anterior.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
                  <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3 flex items-center">
                    <CheckCircleIcon className="w-5 h-5 mr-2" />
                    Reglas base
                  </h3>
                  <ul className="space-y-2 text-green-700 dark:text-green-300 text-sm">
                    <li>• <strong>Consistencia</strong>: mismo formato de fechas, IDs y errores en toda la API.</li>
                    <li>• <strong>Previsibilidad</strong>: los códigos HTTP y la forma del JSON no cambian según el equipo que escribió el endpoint.</li>
                    <li>• <strong>Peticiones sin estado</strong>: cada llamada trae su token y contexto; el servidor no depende de memoria entre peticiones.</li>
                    <li>• <strong>Cambios sin romper clientes</strong>: añadir campos es seguro, renombrar o quitar campos exige nueva versión.</li>
                  </ul>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-3">
                    Recursos en lugar de acciones
                  </h3>
                  <ul className="space-y-2 text-blue-700 dark:text-blue-300 text-sm">
                    <li>• Las URLs nombran <strong>sustantivos</strong> (<code>/orders</code>), nunca verbos (<code>/createOrder</code>).</li>
                    <li>• El verbo HTTP (<code>GET</code>, <code>POST</code>, <code>PATCH</code>, <code>DELETE</code>) indica la operación.</li>
                    <li>• La jerarquía refleja relaciones reales: <code>/users/123/orders</code>.</li>
                    <li>• Envía siempre <code>Content-Type: application/json; charset=utf-8</code>.</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Comparación de rutas</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-green-600 dark:text-green-400 mb-2">Recomendado</h4>
                    <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded">
                      <pre className="text-sm text-green-800 dark:text-green-200 overflow-x-auto">
{`GET    /api/v1/users
GET    /api/v1/users/123
POST   /api/v1/users
PATCH  /api/v1/users/123
DELETE /api/v1/users/123
GET    /api/v1/users/123/orders`}
                      </pre>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-red-600 dark:text-red-400 mb-2">Evitar</h4>
                    <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded">
                      <pre className="text-sm text-red-800 dark:text-red-200 overflow-x-auto">
{`GET    /api/getUsers
POST   /api/createUser
POST   /api/update_user_by_id
DELETE /api/deleteUser/123
GET    /api/user-orders.json`}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="naming-conventions" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Convenciones de nomenclatura en URLs y JSON</h2>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 mb-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Rutas en minúsculas y con guiones</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  Usa siempre minúsculas, sustantivos en plural para colecciones y guiones medios (<code>kebab-case</code>) para separar palabras. Evita mezclar singular y plural o extensiones como <code>.json</code> en la ruta.
                </p>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
                    <code className="text-green-600 dark:text-green-400">/api/v1/payment-methods</code>
                    <span className="text-gray-500 dark:text-gray-400">Correcto</span>
                  </div>
                  <div className="flex justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
                    <code className="text-red-600 dark:text-red-400">/api/v1/paymentMethods</code>
                    <span className="text-gray-500 dark:text-gray-400">Evitar camelCase en URLs</span>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Nombres de campos en el JSON</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  En APIs web el estándar más extendido es <code>camelCase</code> (porque encaja directo con JavaScript y TypeScript). Si tu backend en Python o Ruby usa <code>snake_case</code>, puedes mantenerlo siempre que sea uniforme en toda la API; lo peor es mezclar ambos estilos en el mismo objeto. Usa fechas en ISO 8601 UTC (<code>2026-11-29T10:30:00Z</code>) y booleanos claros como <code>isActive</code> o <code>hasAccess</code>.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-green-600 dark:text-green-400 mb-2">Consistente (camelCase)</h4>
                    <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded">
                      <pre className="text-sm text-green-800 dark:text-green-200 overflow-x-auto">
{`{
  "userId": "usr_8491",
  "firstName": "Lucía",
  "isVerified": true,
  "createdAt": "2026-11-29T10:30:00Z"
}`}
                      </pre>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-red-600 dark:text-red-400 mb-2">Estilos mezclados</h4>
                    <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded">
                      <pre className="text-sm text-red-800 dark:text-red-200 overflow-x-auto">
{`{
  "user_id": 8491,
  "FirstName": "Lucía",
  "verified": "yes",
  "created": "29/11/2026"
}`}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section id="http-methods" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Métodos HTTP e idempotencia</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Elegir bien el método HTTP define si un cliente o un proxy puede reintentar una petición fallida sin duplicar cobros ni borrar datos por accidente. Un método es <strong>idempotente</strong> cuando repetir exactamente la misma llamada deja el recurso en el mismo estado.
              </p>

              <div className="overflow-x-auto bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
                <table className="min-w-full text-sm text-left">
                  <thead className="bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Método</th>
                      <th className="px-4 py-3 font-semibold">Uso principal</th>
                      <th className="px-4 py-3 font-semibold">Idempotente</th>
                      <th className="px-4 py-3 font-semibold">Ejemplo</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700 text-gray-700 dark:text-gray-300">
                    <tr>
                      <td className="px-4 py-3 font-mono font-semibold text-blue-600 dark:text-blue-400">GET</td>
                      <td className="px-4 py-3">Leer un recurso o listado sin efectos secundarios</td>
                      <td className="px-4 py-3">Sí (y seguro)</td>
                      <td className="px-4 py-3 font-mono text-xs">GET /orders/456</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono font-semibold text-green-600 dark:text-green-400">POST</td>
                      <td className="px-4 py-3">Crear un recurso nuevo o disparar una acción</td>
                      <td className="px-4 py-3">No (salvo clave de idempotencia)</td>
                      <td className="px-4 py-3 font-mono text-xs">POST /orders</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono font-semibold text-amber-600 dark:text-amber-400">PUT</td>
                      <td className="px-4 py-3">Reemplazar el recurso completo con el cuerpo enviado</td>
                      <td className="px-4 py-3">Sí</td>
                      <td className="px-4 py-3 font-mono text-xs">PUT /users/123</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono font-semibold text-purple-600 dark:text-purple-400">PATCH</td>
                      <td className="px-4 py-3">Actualizar solo los campos enviados en el JSON</td>
                      <td className="px-4 py-3">Depende de la operación</td>
                      <td className="px-4 py-3 font-mono text-xs">PATCH /users/123</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 font-mono font-semibold text-red-600 dark:text-red-400">DELETE</td>
                      <td className="px-4 py-3">Eliminar un recurso existente</td>
                      <td className="px-4 py-3">Sí</td>
                      <td className="px-4 py-3 font-mono text-xs">DELETE /orders/456</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">
                En endpoints <code>POST</code> críticos (como pagos o creación de pedidos), admite una cabecera <code>Idempotency-Key</code> para que un reintento por corte de red devuelva el resultado original en lugar de crear un duplicado.
              </p>
            </section>

            <section id="status-codes" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Códigos de estado HTTP</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                No devuelvas <code>200 OK</code> con un campo <code>&quot;ok&quot;: false</code> dentro del JSON. Los clientes HTTP, cachés y herramientas de monitoreo deciden cómo reaccionar mirando primero el código de estado.
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
                  <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-4">2xx — Éxito</h3>
                  <ul className="space-y-3 text-sm text-green-800 dark:text-green-200">
                    <li><strong>200 OK</strong>: lectura, actualización o acción síncrona con cuerpo de respuesta.</li>
                    <li><strong>201 Created</strong>: recurso creado tras un <code>POST</code>; incluye cabecera <code>Location</code> con su URL.</li>
                    <li><strong>202 Accepted</strong>: tarea aceptada para proceso en segundo plano (devuelve el ID del trabajo).</li>
                    <li><strong>204 No Content</strong>: borrado o actualización sin cuerpo de respuesta.</li>
                  </ul>
                </div>

                <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-lg border border-red-200 dark:border-red-800">
                  <h3 className="text-lg font-semibold text-red-800 dark:text-red-200 mb-4">4xx y 5xx — Errores</h3>
                  <ul className="space-y-3 text-sm text-red-800 dark:text-red-200">
                    <li><strong>400 Bad Request</strong>: JSON mal formado o parámetro inválido en la sintaxis.</li>
                    <li><strong>401 Unauthorized</strong>: falta el token de autenticación o caducó.</li>
                    <li><strong>403 Forbidden</strong>: el usuario está autenticado, pero no tiene permiso.</li>
                    <li><strong>404 Not Found</strong>: el recurso no existe (o se oculta por seguridad).</li>
                    <li><strong>409 Conflict</strong>: conflicto de estado (p. ej., email duplicado o versión desactualizada).</li>
                    <li><strong>422 Unprocessable Entity</strong>: JSON válido, pero falla una regla de validación de negocio.</li>
                    <li><strong>429 Too Many Requests</strong>: límite de tasa superado; añade cabecera <code>Retry-After</code>.</li>
                    <li><strong>500 / 503</strong>: fallo interno del servidor o servicio temporalmente caído.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="error-handling" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <ExclamationTriangleIcon className="w-8 h-8 mr-3 text-orange-600" />
                Formato uniforme de errores
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Todos los errores 4xx y 5xx deben compartir la misma estructura JSON (puedes seguir RFC 9457 o un sobre propio estable). Incluye un código legible por máquina para que el frontend no dependa de comparar texto en español o inglés, un mensaje claro para humanos y un <code>requestId</code> para rastrear el fallo en los logs.
              </p>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Ejemplo de respuesta 422</h3>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg mb-4">
                  <pre className="text-sm overflow-x-auto">
{`{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "Los datos del usuario no son válidos.",
    "requestId": "req_01JDR9X8M2K",
    "timestamp": "2026-11-29T10:30:00Z",
    "fields": [
      {
        "field": "email",
        "code": "INVALID_FORMAT",
        "message": "El correo debe tener un dominio válido."
      },
      {
        "field": "age",
        "code": "OUT_OF_RANGE",
        "message": "La edad debe estar entre 18 y 120."
      }
    ]
  }
}`}
                  </pre>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Nunca expongas trazas de pila (stack traces), consultas SQL ni rutas internas del servidor en respuestas 500 de producción. Regístralas en tu servidor con el <code>requestId</code> y devuelve al cliente solo ese identificador.
                </p>
              </div>
            </section>

            <section id="pagination" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Paginación, filtros y ordenación</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Ningún endpoint de listado debe devolver registros ilimitados. Fija un tamaño de página por defecto (por ejemplo, <code>limit=20</code>) y un tope máximo (por ejemplo, <code>100</code>) para evitar que una sola petición sature la base de datos.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Paginación por página / offset</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    <code>GET /orders?page=2&amp;limit=20</code> es fácil de implementar y permite saltar directo a la página 5. Sin embargo, si se insertan elementos nuevos mientras el usuario navega, el siguiente bloque puede repetir elementos ya vistos, y los <code>OFFSET</code> grandes en SQL se vuelven lentos.
                  </p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Paginación por cursor (keyset)</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    <code>GET /orders?cursor=eyJpZCI6MTA0fQ&amp;limit=20</code> apunta al último elemento leído. Mantiene tiempo constante incluso en tablas con millones de filas y no duplica elementos en feeds en tiempo real.
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Respuesta paginada con cursor</h3>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                  <pre className="text-sm overflow-x-auto">
{`{
  "data": [
    { "id": "ord_105", "total": 49.90, "status": "paid" },
    { "id": "ord_104", "total": 19.00, "status": "shipped" }
  ],
  "pagination": {
    "limit": 20,
    "hasMore": true,
    "nextCursor": "eyJpZCI6Im9yZF8xMDQifQ"
  }
}`}
                  </pre>
                </div>
              </div>
            </section>

            <section id="versioning" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Versionado y compatibilidad hacia atrás</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                El versionado en la ruta (<code>/api/v1/users</code>) es la opción más directa y fácil de probar en un navegador, cachés y logs. Solo sube la versión mayor (<code>v2</code>) ante cambios que rompen clientes existentes:
              </p>
              <ul className="space-y-2 text-gray-700 dark:text-gray-300 text-sm mb-4">
                <li>• <strong>Cambios compatibles (no requieren v2)</strong>: añadir campos opcionales nuevos en la respuesta, añadir endpoints nuevos o admitir parámetros de consulta opcionales.</li>
                <li>• <strong>Cambios incompatibles (exigen v2)</strong>: eliminar o renombrar un campo, cambiar el tipo de un valor (de número a cadena) o volver obligatorio un campo que antes era opcional.</li>
              </ul>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Para detectar cambios accidentales en el contrato antes de desplegar, compara la respuesta antigua y la nueva con nuestra herramienta de{" "}
                <Link href="/json-diff/" className="text-blue-600 dark:text-blue-400 hover:underline">comparación JSON (Diff)</Link>.
              </p>
            </section>

            <section id="security-performance" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Rendimiento y seguridad</h2>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <p>• <strong>Valida toda entrada en el borde</strong>: rechaza payloads que no cumplan tu esquema antes de tocar la base de datos. Consulta nuestra <Link href="/wiki/es/json-validation/" className="text-blue-600 dark:text-blue-400 hover:underline">guía de validación y JSON Schema</Link>.</p>
                <p>• <strong>IDs grandes como texto</strong>: si usas enteros de 64 bits (Snowflake, IDs financieros), serialízalos como cadena en JSON para evitar pérdida de precisión en JavaScript (límite seguro de 53 bits).</p>
                <p>• <strong>Compresión HTTP</strong>: activa Brotli o Gzip en el servidor; un JSON con nombres repetidos suele reducirse un 70–85% en transferencia.</p>
                <p>• <strong>Caché explícita</strong>: usa cabeceras <code>ETag</code> y <code>Cache-Control</code> en respuestas <code>GET</code> públicas o poco cambiantes.</p>
              </div>
            </section>

            <section className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800 mb-12">
              <h2 className="text-xl font-semibold text-blue-800 dark:text-blue-200 mb-4">
                Herramientas y guías relacionadas
              </h2>
              <div className="grid md:grid-cols-2 gap-6 text-sm text-blue-700 dark:text-blue-300">
                <ul className="space-y-2">
                  <li>• <Link href="/" className="hover:underline">Formateador JSON en línea</Link></li>
                  <li>• <Link href="/json-validator/" className="hover:underline">Validador de sintaxis JSON</Link></li>
                  <li>• <Link href="/json-to-json-schema/" className="hover:underline">Generar JSON Schema desde un payload</Link></li>
                  <li>• <Link href="/json-diff/" className="hover:underline">Comparar dos respuestas JSON</Link></li>
                </ul>
                <ul className="space-y-2">
                  <li>• <Link href="/wiki/es/json-guide/" className="hover:underline">Guía completa de JSON</Link></li>
                  <li>• <Link href="/wiki/es/json-validation/" className="hover:underline">Validación y Schema JSON</Link></li>
                  <li>• <Link href="/wiki/es/json-performance/" className="hover:underline">Optimización de rendimiento JSON</Link></li>
                </ul>
              </div>
            </section>
          </article>

          <WikiTranslations locale="es" slug="json-api-best-practices" />

          <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
              <p className="mt-2">
                <Link href="/wiki/es/" className="text-blue-600 dark:text-blue-400 hover:underline mr-4">
                  Volver a la Base de Conocimiento
                </Link>
                <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Volver a Herramientas JSON
                </Link>
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
