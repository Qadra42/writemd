import { useEffect } from 'react';
import mermaid from 'mermaid';

export default function MermaidRenderer() {
  useEffect(() => {
    // Initialize Mermaid with config
    mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose',
    });

    // Find all mermaid code blocks and render them
    const renderMermaidDiagrams = async () => {
      const mermaidBlocks = document.querySelectorAll('pre code.language-mermaid');

      for (const block of Array.from(mermaidBlocks)) {
        const code = block.textContent || '';
        const pre = block.parentElement;

        if (!pre) continue;

        try {
          // Generate unique ID for the diagram
          const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;

          // Render the diagram
          const { svg } = await mermaid.render(id, code);

          // Replace the pre block with the rendered SVG
          const container = document.createElement('div');
          container.className = 'mermaid-diagram my-6';
          container.innerHTML = svg;

          pre.replaceWith(container);
        } catch (error) {
          console.error('Mermaid rendering error:', error);
          // Keep the code block if rendering fails
        }
      }
    };

    renderMermaidDiagrams();
  }, []);

  return null; // This component doesn't render anything itself
}
