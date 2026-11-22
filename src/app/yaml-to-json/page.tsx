import ToolPage, { toolMetadata } from "@/components/ToolPage";

export const metadata = toolMetadata("yaml-to-json");

export default function Page() {
  return (
    <>
      <ToolPage id="yaml-to-json" />
      <section className="bg-[#f7f7f4] px-6 pb-12 text-[15px] leading-relaxed text-[#141414]">
        <div className="mx-auto max-w-3xl border-t border-[#dedede] pt-6">
          <h2 className="text-lg font-semibold">Quick answers: YAML checker</h2>
          <h3 className="mt-4 font-semibold">Can I use this as a YAML checker?</h3>
          <p className="mt-1">
            Partly. Paste your YAML and it tries to turn it into JSON. If it works, the YAML is
            readable. If not, you get an error message instead of output.
          </p>
          <h3 className="mt-4 font-semibold">What does it catch?</h3>
          <p className="mt-1">
            Tabs for indentation are rejected, because YAML only allows spaces. Lines that
            don&apos;t fit the structure are also reported as errors.
          </p>
          <h3 className="mt-4 font-semibold">What can&apos;t it check?</h3>
          <p className="mt-1">
            Anchors, aliases and multi-document files aren&apos;t supported. YAML that uses them
            will fail here even if it&apos;s valid. This is not a full YAML validator. To check
            JSON instead, use the{" "}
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
