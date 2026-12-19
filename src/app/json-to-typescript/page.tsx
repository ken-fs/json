import ToolPage, { toolMetadata } from "@/components/ToolPage";

export const metadata = toolMetadata("json-to-typescript");

export default function Page() {
  return (
    <>
      <ToolPage id="json-to-typescript" />
      <section className="bg-[#f7f7f4] px-6 pb-12 text-[15px] leading-relaxed text-[#141414]">
        <div className="mx-auto max-w-3xl border-t border-[#dedede] pt-6">
          <h2 className="text-lg font-semibold">JSON to TypeScript: optional fields</h2>
          <p className="mt-1">
            Paste a JSON array to generate a TypeScript interface from all its records.
            Include records with missing fields so the generator can mark them optional.
          </p>
          <pre className="overflow-x-auto">{`[
  {"id": 1, "nickname": "Jo"},
  {"id": 2}
]`}</pre>
          <p className="mt-1">
            Both records have a numeric ID. Only the first has a nickname.
            Look for these two lines in the generated interface:
          </p>
          <pre className="overflow-x-auto">{`id: number;
nickname?: string;`}</pre>
          <h3 className="mt-4 font-semibold">Missing and null mean different things</h3>
          <p className="mt-1">
            Replace the second record with <code>{`{"id": 2, "nickname": null}`}</code>.
            Now both records have the key. The field is required, but its value can be
            a string or <code>null</code>.
          </p>
          <p className="mt-1">
            TypeScript won&apos;t check incoming data at runtime. Compare the interface with
            your API documentation before using it.
          </p>
        </div>
      </section>
    </>
  );
}
