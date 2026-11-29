import { Metadata } from "next";
import { wikiMetadata, type WikiMetaInput } from '@/lib/wikiMeta';
import WikiJsonLd from '@/components/WikiJsonLd';
import WikiTranslations from '@/components/WikiTranslations';
import Header from "@/components/Header";
import Link from "next/link";
import { ArrowLeftIcon, AcademicCapIcon, CheckCircleIcon, ExclamationTriangleIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";

const META: WikiMetaInput = {
  locale: 'pt',
  slug: 'json-validation',
  title: 'Validação e Schema JSON: Guia Prático',
  description: 'Valide JSON com JSON Schema: como escrever schemas, quais palavras-chave importam, como os erros são reportados e onde a validação se encaixa.',
  keywords: 'validação JSON,JSON Schema,validação dados,qualidade dados,validação formato JSON',
  socialTitle: 'Validação e Schema JSON',
  section: 'Validação',
  publishedTime: '2025-01-15',
  modifiedTime: '2026-11-29',
};

export const metadata: Metadata = wikiMetadata(META);

export default function JSONValidationPortuguesePage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <WikiJsonLd {...META} />
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center space-x-4 mb-6">
            <Link href="/wiki/pt/" className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300">
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Voltar à Base de Conhecimento
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="/" className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
              Voltar às Ferramentas JSON
            </Link>
          </div>

          <header className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
              <AcademicCapIcon className="w-10 h-10 mr-4 text-purple-600" />
              Validação e Schema JSON
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
              Guia completo para validação de dados JSON usando JSON Schema e estratégias de tratamento de erros
            </p>
          </header>

          <nav className="bg-white dark:bg-gray-800 rounded-lg p-6 mb-8 border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
              <ShieldCheckIcon className="w-5 h-5 mr-2" />
              Índice
            </h2>
            <ul className="space-y-2 text-sm">
              <li><a href="#syntax-vs-schema" className="text-blue-600 dark:text-blue-400 hover:underline">Sintaxe vs. Schema: os dois níveis de validação</a></li>
              <li><a href="#json-schema-basics" className="text-blue-600 dark:text-blue-400 hover:underline">Estrutura básica de um JSON Schema</a></li>
              <li><a href="#data-types-validation" className="text-blue-600 dark:text-blue-400 hover:underline">Regras por tipo de dado</a></li>
              <li><a href="#composition" className="text-blue-600 dark:text-blue-400 hover:underline">Composição e reutilização com $defs e $ref</a></li>
              <li><a href="#error-handling" className="text-blue-600 dark:text-blue-400 hover:underline">Como os erros são reportados</a></li>
              <li><a href="#where-to-validate" className="text-blue-600 dark:text-blue-400 hover:underline">Onde validar no fluxo da aplicação</a></li>
            </ul>
          </nav>

          <article className="prose prose-lg max-w-none dark:prose-invert">

            <section id="syntax-vs-schema" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Sintaxe vs. Schema: os dois níveis de validação</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Validar JSON acontece em duas etapas diferentes. Primeiro, o parser confere se o texto segue a gramática do JSON: aspas duplas em chaves e strings, sem vírgulas sobrando, sem comentários. Segundo, o validador de schema confere se o JSON já parseado tem os campos obrigatórios, os tipos esperados e os limites de negócio.
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-lg border border-green-200 dark:border-green-800">
                  <h3 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-3 flex items-center">
                    <CheckCircleIcon className="w-5 h-5 mr-2" />
                    Validação de sintaxe
                  </h3>
                  <ul className="space-y-2 text-green-700 dark:text-green-300 text-sm">
                    <li>• Garante que <code>JSON.parse()</code> não falhe.</li>
                    <li>• Pega aspas simples, chaves sem aspas e colchetes não fechados.</li>
                    <li>• Para checar um texto rápido, use o <Link href="/json-validator/" className="underline">validador de sintaxe JSON</Link> ou o <Link href="/json-repair/" className="underline">reparador de JSON</Link>.</li>
                  </ul>
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h3 className="text-lg font-semibold text-blue-800 dark:text-blue-200 mb-3">
                    Validação com JSON Schema
                  </h3>
                  <ul className="space-y-2 text-blue-700 dark:text-blue-300 text-sm">
                    <li>• Garante que <code>id</code> é inteiro, <code>email</code> tem formato válido e campos obrigatórios existem.</li>
                    <li>• Impede que campos extras desconhecidos passem despercebidos.</li>
                    <li>• Serve como contrato compartilhado entre frontend, backend e documentação OpenAPI.</li>
                  </ul>
                </div>
              </div>
            </section>

            <section id="json-schema-basics" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Estrutura básica de um JSON Schema</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Um JSON Schema também é um documento JSON. O cabeçalho <code>$schema</code> declara qual especificação está sendo usada (atualmente o Draft 2020-12 é o mais recente, embora o Draft-07 siga amplamente suportado).
              </p>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 mb-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white mb-2">Exemplo de Schema (usuário)</h3>
                    <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded">
                      <pre className="text-xs overflow-x-auto">
{`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://exemplo.com/user.schema.json",
  "title": "User",
  "type": "object",
  "properties": {
    "id": {
      "type": "integer",
      "minimum": 1
    },
    "name": {
      "type": "string",
      "minLength": 2,
      "maxLength": 80
    },
    "email": {
      "type": "string",
      "format": "email"
    },
    "role": {
      "type": "string",
      "enum": ["admin", "editor", "viewer"]
    }
  },
  "required": ["id", "name", "email"],
  "additionalProperties": false
}`}
                      </pre>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-medium text-green-700 dark:text-green-300 mb-2">JSON válido</h3>
                    <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded mb-4">
                      <pre className="text-xs overflow-x-auto text-green-800 dark:text-green-200">
{`{
  "id": 42,
  "name": "Mariana Silva",
  "email": "mariana@exemplo.com",
  "role": "editor"
}`}
                      </pre>
                    </div>

                    <h3 className="font-medium text-red-700 dark:text-red-300 mb-2">JSON inválido (3 violações)</h3>
                    <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded">
                      <pre className="text-xs overflow-x-auto text-red-800 dark:text-red-200">
{`{
  "id": 0,
  "name": "M",
  "email": "mariana@",
  "extra": true
}`}
                      </pre>
                    </div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                      Motivos: <code>id</code> menor que 1, <code>name</code> curto demais, <code>email</code> ausente do formato válido, propriedade <code>extra</code> proibida por <code>additionalProperties: false</code> e falta de <code>email</code> válido.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section id="data-types-validation" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Regras por tipo de dado</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                Em JSON Schema, as palavras-chave de restrição só atuam quando o valor tem o tipo correspondente. Se você esquecer <code>&quot;type&quot;: &quot;string&quot;</code>, um número passará sem ser verificado por <code>minLength</code>.
              </p>

              <div className="space-y-4">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2">Strings (string)</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    Use <code>minLength</code> e <code>maxLength</code> para limitar tamanho, <code>pattern</code> para expressões regulares (sem barras delimitadoras, ex: <code>&quot;^[A-Z]&#123;3&#125;-[0-9]&#123;4&#125;$&quot;</code>), <code>enum</code> para listas fechadas e <code>format</code> para formatos comuns (<code>email</code>, <code>uuid</code>, <code>date-time</code>, <code>uri</code>). Atenção: em alguns validadores como Ajv, a checagem de <code>format</code> exige habilitar o pacote <code>ajv-formats</code>.
                  </p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-2">Números (number e integer)</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    <code>integer</code> aceita apenas números inteiros (como <code>10</code> ou <code>10.0</code> em JSON); <code>number</code> aceita decimais. Combine <code>minimum</code>, <code>maximum</code>, <code>exclusiveMinimum</code> (estritamente maior que) e <code>multipleOf</code> (útil para preços em centavos, ex: <code>0.01</code>).
                  </p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-amber-600 dark:text-amber-400 mb-2">Arrays (array)</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    <code>items</code> define o schema de cada elemento. <code>minItems</code> e <code>maxItems</code> controlam o tamanho da lista — defina sempre um <code>maxItems</code> razoável em APIs públicas para evitar payloads gigantes. <code>uniqueItems: true</code> impede valores duplicados.
                  </p>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-semibold text-purple-600 dark:text-purple-400 mb-2">Objetos (object) e campos opcionais/nulos</h3>
                  <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                    Use <code>required</code> para chaves obrigatórias. Se um campo aceita texto ou nulo, declare <code>&quot;type&quot;: [&quot;string&quot;, &quot;null&quot;]</code>. Deixar uma chave fora de <code>required</code> significa que ela pode ser omitida, mas se estiver presente, precisa respeitar o schema dela.
                  </p>
                </div>
              </div>
            </section>

            <section id="composition" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Composição e reutilização com $defs e $ref</h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Quando um mesmo bloco (como um endereço ou erro padrão) aparece em vários pontos do schema, defina-o uma vez em <code>$defs</code> (ou <code>definitions</code> em drafts antigos) e referencie com <code>$ref</code>. Para tipos polimórficos, use <code>oneOf</code> (deve satisfazer exatamente um subschema) ou <code>anyOf</code> (ao menos um).
              </p>
              <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
                <pre className="text-xs overflow-x-auto">
{`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$defs": {
    "Address": {
      "type": "object",
      "properties": {
        "street": { "type": "string" },
        "zipCode": { "type": "string", "pattern": "^[0-9]{5}-?[0-9]{3}$" }
      },
      "required": ["street", "zipCode"]
    }
  },
  "type": "object",
  "properties": {
    "billingAddress": { "$ref": "#/$defs/Address" },
    "shippingAddress": { "$ref": "#/$defs/Address" }
  },
  "required": ["billingAddress"]
}`}
                </pre>
              </div>
            </section>

            <section id="error-handling" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 flex items-center">
                <ExclamationTriangleIcon className="w-8 h-8 mr-3 text-orange-600" />
                Como os erros são reportados
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                Validadores modernos (como Ajv em JavaScript/TypeScript ou Pydantic/jsonschema em Python) retornam objetos estruturados indicando o caminho do dado que falhou e a regra violada. Em produção, habilite a coleta de todos os erros (<code>allErrors: true</code>) em vez de parar no primeiro, para que o cliente consiga corrigir todos os campos de uma vez.
              </p>

              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 mb-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Saída típica de erro do validador</h3>
                <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg mb-4">
                  <pre className="text-xs overflow-x-auto">
{`[
  {
    "instancePath": "/email",
    "schemaPath": "#/properties/email/format",
    "keyword": "format",
    "params": { "format": "email" },
    "message": "must match format \\"email\\""
  },
  {
    "instancePath": "/id",
    "schemaPath": "#/properties/id/minimum",
    "keyword": "minimum",
    "params": { "limit": 1 },
    "message": "must be >= 1"
  }
]`}
                  </pre>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Mapeie <code>instancePath</code> e <code>keyword</code> para mensagens em português voltadas ao usuário final antes de responder na API, em vez de expor mensagens cruas como <code>&quot;must match format email&quot;</code>.
                </p>
              </div>
            </section>

            <section id="where-to-validate" className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Onde validar no fluxo da aplicação</h2>
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700 space-y-3 text-sm text-gray-700 dark:text-gray-300">
                <p>1. <strong>Na borda da API</strong>: valide o corpo das requisições <code>POST</code>, <code>PUT</code> e <code>PATCH</code> antes da regra de negócio, devolvendo HTTP <code>400</code> ou <code>422</code>.</p>
                <p>2. <strong>Em integrações externas</strong>: valide webhooks e respostas de terceiros para detectar mudanças de contrato cedo, sem gravar dados corrompidos.</p>
                <p>3. <strong>Em pipelines de CI</strong>: valide arquivos de configuração JSON antes do deploy.</p>
                <p>4. <strong>Ponto de partida rápido</strong>: se você já tem um payload real mas ainda não tem schema, gere o rascunho no conversor <Link href="/json-to-json-schema/" className="text-blue-600 dark:text-blue-400 hover:underline">JSON para JSON Schema</Link>, depois refine formatos e limites à mão, e teste gerando exemplos com <Link href="/json-schema-to-json/" className="text-blue-600 dark:text-blue-400 hover:underline">JSON Schema para JSON</Link>.</p>
              </div>
            </section>

            <section className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg border border-blue-200 dark:border-blue-800 mb-12">
              <h2 className="text-xl font-semibold text-blue-800 dark:text-blue-200 mb-4">
                Ferramentas e guias relacionados
              </h2>
              <div className="grid md:grid-cols-2 gap-6 text-sm text-blue-700 dark:text-blue-300">
                <ul className="space-y-2">
                  <li>• <Link href="/json-validator/" className="hover:underline">Validador de sintaxe JSON (linha e coluna)</Link></li>
                  <li>• <Link href="/json-repair/" className="hover:underline">Corrigir JSON quebrado automaticamente</Link></li>
                  <li>• <Link href="/json-to-json-schema/" className="hover:underline">Gerar JSON Schema a partir de JSON</Link></li>
                  <li>• <Link href="/json-schema-to-json/" className="hover:underline">Gerar JSON de exemplo a partir de Schema</Link></li>
                </ul>
                <ul className="space-y-2">
                  <li>• <Link href="/wiki/pt/json-guide/" className="hover:underline">Guia completo de JSON</Link></li>
                  <li>• <Link href="/wiki/pt/json-api-best-practices/" className="hover:underline">Melhores Práticas para API JSON</Link></li>
                  <li>• <Link href="/wiki/pt/json-performance/" className="hover:underline">Otimização de Performance JSON</Link></li>
                </ul>
              </div>
            </section>
          </article>

          <WikiTranslations locale="pt" slug="json-validation" />

          <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
              <p className="mt-2">
                <Link href="/wiki/pt/" className="text-blue-600 dark:text-blue-400 hover:underline mr-4">
                  Voltar à Base de Conhecimento
                </Link>
                <Link href="/" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Voltar às Ferramentas JSON
                </Link>
              </p>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
}
