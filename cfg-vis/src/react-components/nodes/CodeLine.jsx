import hljs from "highlight.js";
import cpp from "highlight.js/lib/languages/cpp";

hljs.registerLanguage("cpp", cpp);

function decodeHtmlEntities(text) {
    return text.replace(/&(?:amp|lt|gt);/g, (c) => {
        switch (c) {
            case "&amp;":
                return "&";
            case "&lt;":
                return "<";
            case "&gt;":
                return ">";
            default:
                return c;
        }
    });
}

export default function CodeLine({ line }) {
    const code = decodeHtmlEntities(line.content ?? "");
    const highlightedLine = hljs.highlight(code, { language: "cpp" }).value;

    return (
        <tr>
            <td> { line.no } </td>
            <td><pre><code className="language-cpp" dangerouslySetInnerHTML={{ __html: highlightedLine }} /></pre></td>
        </tr>
    )
}
