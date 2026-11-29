import { useId, useState, type FormEvent } from 'react';
import {
  RadioFieldset,
  ResponsePanel,
  SnippetPanel,
  buttonPrimaryCls,
  buttonSecondaryCls,
  getOrigin,
  inputCls,
  runGatewayRequest,
  type PlaygroundProps,
  type RequestResult,
} from './shared';

type ScannerMode = 'scan' | 'health';

const MODE_OPTIONS: Array<{ value: ScannerMode; label: string }> = [
  { value: 'scan', label: 'POST /scan (Upload File)' },
  { value: 'health', label: 'GET / (Service Status)' },
];

export function AiScannerPlayground({ apiKey, onRequestCompleted }: PlaygroundProps) {
  const headingId = useId();
  const [mode, setMode] = useState<ScannerMode>('scan');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [notes, setNotes] = useState('');
  const [fileError, setFileError] = useState('');
  const [showFullData, setShowFullData] = useState(false);

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RequestResult | null>(null);

  const fullPath = mode === 'scan' ? '/api/v1/aicanner/scan' : '/api/v1/aicanner/';
  const snippet =
    mode === 'scan'
      ? `const formData = new FormData();
formData.append("file", fileInput.files[0]);${notes.trim() ? `\nformData.append("notes", ${JSON.stringify(notes.trim())});` : ''}

fetch("${getOrigin()}${fullPath}", {
  method: "POST",
  headers: {
    "x-api-key": "${apiKey || 'YOUR_FREE_API_KEY'}"
  },
  body: formData
})
  .then(res => res.json())
  .then(data => console.log(data));`
      : `fetch("${getOrigin()}${fullPath}", {
  headers: {
    "x-api-key": "${apiKey || 'YOUR_FREE_API_KEY'}"
  }
})
  .then(res => res.json())
  .then(data => console.log(data));`;

  async function handleRun(e: FormEvent) {
    e.preventDefault();
    setFileError('');

    if (mode === 'scan' && !selectedFile) {
      setFileError('Please choose a file to upload to /api/v1/aicanner/scan.');
      return;
    }

    setLoading(true);
    setShowFullData(false);

    if (mode === 'scan' && selectedFile) {
      const formData = new FormData();
      formData.append('file', selectedFile);
      if (notes.trim()) {
        formData.append('notes', notes.trim());
      }
      const res = await runGatewayRequest({
        path: fullPath,
        method: 'POST',
        apiKey,
        formData,
        onRequestCompleted,
      });
      setResult(res);
    } else {
      const res = await runGatewayRequest({
        path: fullPath,
        method: 'GET',
        apiKey,
        onRequestCompleted,
      });
      setResult(res);
    }

    setLoading(false);
  }

  return (
    <div className="grid gap-4">
      <div>
        <h3 id={headingId} className="m-0 text-lg font-bold">
          AI Scanner Service Playground
        </h3>
        <p className="m-0 mt-0.5 text-xs text-muted">
          Multipart file upload &amp; document processing microservice running independently on port 4007.
        </p>
      </div>

      <form aria-labelledby={headingId} onSubmit={handleRun} className="grid gap-4">
        <RadioFieldset
          legend="Endpoint Mode"
          name="scanner-mode"
          value={mode}
          options={MODE_OPTIONS}
          onChange={(next) => {
            setMode(next);
            setFileError('');
          }}
        />

        {mode === 'scan' && (
          <div className="grid gap-4">
            <div>
              <label htmlFor="scanner-file" className="mb-1 block text-sm font-semibold">
                File to Scan (multipart field: <code>file</code>) <span aria-hidden="true">*</span>
              </label>
              <input
                id="scanner-file"
                name="file"
                type="file"
                accept=".pdf,image/*,.txt,.md,.json"
                aria-invalid={fileError ? 'true' : undefined}
                aria-describedby={fileError ? 'scanner-file-error' : 'scanner-file-help'}
                onChange={(e) => {
                  const file = e.target.files?.[0] ?? null;
                  setSelectedFile(file);
                  if (file) setFileError('');
                }}
                className="block w-full cursor-pointer rounded-lg border border-border bg-bg p-2.5 text-sm text-text"
              />
              <p id="scanner-file-help" className="mt-1 mb-0 text-xs text-muted">
                {selectedFile
                  ? `Selected: ${selectedFile.name} (${selectedFile.type || 'unknown MIME'}, ${(selectedFile.size / 1024).toFixed(1)} KB)`
                  : 'Choose a PDF, image, or text file. Sent as multipart/form-data.'}
              </p>
              {fileError && (
                <p id="scanner-file-error" role="alert" className="mt-1 mb-0 text-xs font-semibold text-danger">
                  {fileError}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="scanner-notes" className="mb-1 block text-sm font-semibold">
                Optional Form Metadata (<code>notes</code>)
              </label>
              <input
                id="scanner-notes"
                name="notes"
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Optional context sent alongside the uploaded file"
                className={inputCls}
              />
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <code className="text-xs">
            {mode === 'scan' ? 'POST' : 'GET'} {fullPath}
          </code>
          <button type="submit" disabled={loading} className={buttonPrimaryCls}>
            {loading ? 'Uploading...' : mode === 'scan' ? 'Upload & Scan File' : 'Check Scanner Service'}
          </button>
        </div>
      </form>

      <SnippetPanel snippet={snippet} />

      <ResponsePanel
        result={result}
        loading={loading}
        renderPreview={(data) => {
          if (!data || typeof data !== 'object') return null;
          const payload = data as { message?: string; data?: string };
          const base64Data = typeof payload.data === 'string' ? payload.data : null;
          const previewText =
            base64Data && !showFullData && base64Data.length > 240
              ? `${base64Data.slice(0, 240)}... (${base64Data.length.toLocaleString()} chars total)`
              : base64Data;

          return (
            <div className="grid gap-3 rounded-xl border border-border bg-surface-muted/40 p-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong>{payload.message ?? 'Response received'}</strong>
                {base64Data && (
                  <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-xs font-semibold text-accent">
                    Base64 payload: {base64Data.length.toLocaleString()} chars
                  </span>
                )}
              </div>
              {previewText && (
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-muted">Returned data preview</span>
                    {base64Data && base64Data.length > 240 && (
                      <button
                        type="button"
                        onClick={() => setShowFullData((prev) => !prev)}
                        className={buttonSecondaryCls}
                      >
                        {showFullData ? 'Collapse Payload' : 'Show Full Base64'}
                      </button>
                    )}
                  </div>
                  <pre className="break-all whitespace-pre-wrap">{previewText}</pre>
                </div>
              )}
            </div>
          );
        }}
      />
    </div>
  );
}
