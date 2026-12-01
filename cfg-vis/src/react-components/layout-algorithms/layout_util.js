
// berechne Knotendimensionen basierend auf den Codezeilen im Textfeld
// ermöglicht ein präziseres Layout schon beim ersten Render
export function getNodeDimension(node, maxWidth, maxHeight) {

    if (node.type === "function-node") {
        return { width: node.width || 200, height: node.height || 400 };
    }

    if (Number.isFinite(node.width) && Number.isFinite(node.height)) {
        return { width: node.width, height: node.height };
    }

    // Basis-Dimensionen
    const PADDING = 20;         // Padding des Knotens (2 × 10px)
    const LABEL_HEIGHT = 16;    // Höhe des Labels (mit margin)
    const HANDLES = 8;          // Höhe der Handles
    const CHAR_WIDTH = 5.2;       // Monospace Zeichenbreite in px (7pt Font ~ 5px)
    const LINE_HEIGHT = 14;     // CSS: max-height: 14px für pre-Tags
    const LINE_NUMBER_WIDTH = 19; // Breite der Zeilennummern-Spalte
    
    // cfg-nodes: Dimensionen aus Codezeilen berechnen
    if (node.data?.text && Array.isArray(node.data.text) && node.data.text.length > 0) {
        const numLines = node.data.text.length;
        const height = numLines * LINE_HEIGHT + LABEL_HEIGHT + PADDING + HANDLES;
        
        const longestLine = Math.max(
            node.data.label?.length || 0,
            ...node.data.text.map((line) => {
                const content = line.content || '';
                return content.length;
            })
        );
        
        const width = longestLine * CHAR_WIDTH + LINE_NUMBER_WIDTH + PADDING;
        
        return { 
            width: Math.min(width, maxWidth), // Minimum Breite
            height: Math.min(height, maxHeight) // Minimum Höhe
        };
    }
    
    // Fallback für Knoten ohne Codezeilen (nur Label wie "main0", "main5")
    const labelLength = node.data?.label?.length || 4;
    // Die echte CSS-Breite ergibt sich aus: Label-Breite + Padding
    const width = labelLength * CHAR_WIDTH + PADDING;
    
    return {
        width: Math.min(width, maxWidth),
        height: Math.min(40, maxHeight)
    };
}