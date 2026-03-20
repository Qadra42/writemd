import { useState, useEffect, useCallback } from 'react';
import { EditorView, basicSetup } from 'codemirror';
import { markdown } from '@codemirror/lang-markdown';
import { EditorState } from '@codemirror/state';

interface EditorProps {
  initialContent?: string;
}

export default function Editor({ initialContent = '' }: EditorProps) {
  const [content, setContent] = useState(initialContent);
  const [preview, setPreview] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishedUrl, setPublishedUrl] = useState('');
  const [editorView, setEditorView] = useState<EditorView | null>(null);

  // Initialize CodeMirror
  useEffect(() => {
    const parent = document.getElementById('codemirror-editor');
    if (!parent || editorView) return;

    const startState = EditorState.create({
      doc: initialContent,
      extensions: [
        basicSetup,
        markdown(),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            const newContent = update.state.doc.toString();
            setContent(newContent);
          }
        }),
      ],
    });

    const view = new EditorView({
      state: startState,
      parent,
    });

    setEditorView(view);

    return () => {
      view.destroy();
    };
  }, []);

  // Update preview (debounced)
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!content) {
        setPreview('');
        return;
      }

      try {
        const response = await fetch('/api/preview', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ markdown: content }),
        });

        if (response.ok) {
          const { html } = await response.json();
          setPreview(html);
        }
      } catch (error) {
        console.error('Preview error:', error);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [content]);

  const handlePublish = async () => {
    if (!content.trim()) {
      alert('Please write something before publishing!');
      return;
    }

    setIsPublishing(true);

    try {
      const response = await fetch('/api/publish', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, source: 'web' }),
      });

      if (response.ok) {
        const data = await response.json();
        setPublishedUrl(data.url);

        // Redirect after a brief moment
        setTimeout(() => {
          window.location.href = data.url;
        }, 1000);
      } else {
        const error = await response.json();
        alert(`Failed to publish: ${error.error}`);
      }
    } catch (error) {
      console.error('Publish error:', error);
      alert('Failed to publish note');
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="border-b bg-white px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold">WriteMD</h1>
        <button
          onClick={handlePublish}
          disabled={isPublishing}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPublishing ? 'Publishing...' : 'Publish'}
        </button>
      </div>

      {/* Success message */}
      {publishedUrl && (
        <div className="bg-green-50 border-b border-green-200 px-4 py-3 text-green-800">
          Published! Redirecting to{' '}
          <a href={publishedUrl} className="underline">
            {publishedUrl}
          </a>
        </div>
      )}

      {/* Editor and Preview */}
      <div className="flex-1 flex overflow-hidden">
        {/* Editor pane */}
        <div className="w-1/2 border-r flex flex-col">
          <div className="px-4 py-2 bg-gray-50 border-b text-sm font-medium text-gray-700">
            Markdown
          </div>
          <div className="flex-1 overflow-auto">
            <div id="codemirror-editor" className="h-full" />
          </div>
        </div>

        {/* Preview pane */}
        <div className="w-1/2 flex flex-col">
          <div className="px-4 py-2 bg-gray-50 border-b text-sm font-medium text-gray-700">
            Preview
          </div>
          <div className="flex-1 overflow-auto p-8">
            {preview ? (
              <article
                className="prose prose-slate max-w-none"
                dangerouslySetInnerHTML={{ __html: preview }}
              />
            ) : (
              <p className="text-gray-400 text-center mt-8">
                Start typing to see the preview...
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
