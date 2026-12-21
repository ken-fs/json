import ToolPage, { toolMetadata } from "@/components/ToolPage";

export const metadata = toolMetadata("json-schema-to-json");

export default function Page() {
  return (
    <>
      <ToolPage id="json-schema-to-json" />
      <section className="bg-[#f7f7f4] px-6 pb-12 text-[15px] leading-relaxed text-[#141414]">
        <div className="mx-auto max-w-3xl border-t border-[#dedede] pt-6">
          <h2 className="text-lg font-semibold">JSON Schema to JSON: generate a sample</h2>
          <p className="mt-1">
            Paste a JSON Schema above to generate one sample JSON document. Try this schema:
          </p>
          <pre><code>{`{
  "type": "object",
  "properties": {
    "status": {
      "enum": ["draft", "sent"],
      "default": "sent"
    }
  }
}`}</code></pre>
          <p className="mt-1">The sample uses the first allowed status:</p>
          <pre><code>{`{"status": "draft"}`}</code></pre>
          <h3 className="mt-4 font-semibold">Why didn’t the generator use my default?</h3>
          <p className="mt-1">
            The generator checks <code>const</code> first, then the first <code>enum</code> value.
            Next it tries <code>default</code>, then the first entry in <code>examples</code>.
            To get <code>sent</code> here, put it first in the list.
          </p>
          <p className="mt-1">
            Check the sample against your schema before using it in tests. For <code>oneOf</code>{" "}
            and <code>anyOf</code>, the generator only tries the first option.
          </p>
          <h3 className="mt-4 font-semibold">I have JSON and need the schema.</h3>
          <p className="mt-1">
            Use{" "}
            <a className="text-[#1261ff] underline" href="/json-to-json-schema/">
              JSON to JSON Schema
            </a>{" "}
            to build a schema from a sample.
          </p>
          <h3 className="mt-4 font-semibold">Is this a JSON to JSON converter?</h3>
          <p className="mt-1">
            Not exactly. It turns a JSON Schema into a sample JSON document. To tidy JSON you
            already have, use the{" "}
            <a className="text-[#1261ff] underline" href="/json-minifier/">
              JSON minifier
            </a>
            . To check it, use the{" "}
            <a className="text-[#1261ff] underline" href="/json-validator/">
              JSON validator
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
