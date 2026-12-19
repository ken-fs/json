import ToolPage, { toolMetadata } from "@/components/ToolPage";

export const metadata = toolMetadata("xml-to-json");

export default function Page() {
  return (
    <>
      <ToolPage id="xml-to-json" />
      <section className="bg-[#f7f7f4] px-6 pb-12 text-[15px] leading-relaxed text-[#141414]">
        <div className="mx-auto max-w-3xl border-t border-[#dedede] pt-6">
          <h2 className="text-lg font-semibold">Convert an XML file to JSON</h2>
          <p className="mt-1">
            Paste XML into the converter above, then copy the JSON into a .json file.
            The conversion runs in your browser.
          </p>
          <p className="mt-1">
            Check postcodes before saving. The converter reads <code>02134</code> as 2134.
            Restore it as <code>&quot;02134&quot;</code> to keep the zero. Check JSON syntax with the{" "}
            <a className="text-[#1261ff] underline" href="/json-validator/">
              JSON validator
            </a>
            .
          </p>
          <h2 className="mt-6 text-lg font-semibold">XML to JSON example: repeated tags</h2>
          <p className="mt-1">Paste this list into the converter:</p>
          <pre className="overflow-x-auto">{`<list id="A"><item>Tea</item><item>Milk</item></list>`}</pre>
          <p className="mt-1">The id attribute becomes @id. Both items share one array:</p>
          <pre className="overflow-x-auto">{`{"list":{"@id":"A","item":["Tea","Milk"]}}`}</pre>
          <p className="mt-1">
            Remove the Milk element and <code>list.item</code> becomes the string <code>&quot;Tea&quot;</code>.
            If your code expects an array, test both versions before importing a batch.
          </p>
          <h2 className="mt-6 text-lg font-semibold">Quick answers: XML to JSON in JavaScript</h2>
          <h3 className="mt-4 font-semibold">How do I convert XML to JSON in JavaScript?</h3>
          <p className="mt-1">
            JavaScript has no built-in XML-to-JSON function. In the browser, parse the XML with{" "}
            <code>DOMParser</code>, then walk the nodes and build an object yourself. In Node.js,
            most people use a library such as fast-xml-parser or xml2js.
          </p>
          <h3 className="mt-4 font-semibold">Is there a faster way?</h3>
          <p className="mt-1">
            Yes. Paste your XML into the tool above and copy the JSON. It&apos;s handy for checking
            what the result should look like before you write code. Attributes become{" "}
            <code>@name</code> keys and mixed text goes under <code>#text</code>. Going the other
            way? Try{" "}
            <a className="text-[#1261ff] underline" href="/json-to-xml/">
              JSON to XML
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
