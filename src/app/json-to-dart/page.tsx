import ToolPage, { toolMetadata } from "@/components/ToolPage";

export const metadata = toolMetadata("json-to-dart");

export default function Page() {
  return (
    <>
      <ToolPage id="json-to-dart" />
      <section className="bg-[#f7f7f4] px-6 pb-12 text-[15px] leading-relaxed text-[#141414]">
        <div className="mx-auto max-w-3xl border-t border-[#dedede] pt-6">
          <h2 className="text-lg font-semibold">How to convert JSON to Dart</h2>
          <p className="mt-1">
            Paste JSON to generate Dart classes with <code>fromJson</code> and <code>toJson</code>.
            Copy the classes into a <code>.dart</code> file in your Flutter project.
          </p>
          <p className="mt-1">
            Every nested object gets its own class. Use a sample with real values, because the
            types come from what you paste. If the JSON won&apos;t convert, check it with the{" "}
            <a className="text-[#1261ff] underline" href="/json-validator/">
              JSON validator
            </a>{" "}
            or fix it with{" "}
            <a className="text-[#1261ff] underline" href="/json-repair/">
              JSON repair
            </a>
            . Need another language? Try{" "}
            <a className="text-[#1261ff] underline" href="/json-to-kotlin/">
              JSON to Kotlin
            </a>
            .
          </p>
          <h3 className="mt-4 font-semibold">How to read a JSON string in Flutter</h3>
          <p className="mt-1">
            Try <code>{'{"id":7,"name":"Mia"}'}</code> in the converter. The generated factory
            expects a map, so decode the response text first. Replace <code>User</code> with
            your generated class name.
          </p>
          <pre className="mt-2 overflow-x-auto"><code>{`import 'dart:convert';

User readUser(String body) {
  final data = jsonDecode(body) as Map<String, dynamic>;
  return User.fromJson(data);
}`}</code></pre>
          <p className="mt-1">
            If the response starts with <code>[</code>, decode it as a list instead.
            Call <code>User.fromJson</code> on each object, not on the whole list.
          </p>
        </div>
      </section>
    </>
  );
}
