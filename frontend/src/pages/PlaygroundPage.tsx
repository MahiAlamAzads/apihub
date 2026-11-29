import { useEffect, useRef } from 'react';
import { Link, Navigate, NavLink, useParams, useSearchParams } from 'react-router-dom';
import {
  PLAYGROUND_SERVICES,
  findPlaygroundIdForResource,
  getPlaygroundById,
} from '../playgrounds/registry';
import { inputCls } from '../playgrounds/shared';
import type { CatalogResponse } from '../types';

interface PlaygroundPageProps {
  catalog: CatalogResponse | null;
  apiKey: string;
  onApiKeyChange: (val: string) => void;
  onRequestCompleted?: () => void;
}

export function PlaygroundPage({
  catalog,
  apiKey,
  onApiKeyChange,
  onRequestCompleted,
}: PlaygroundPageProps) {
  const { serviceId } = useParams<{ serviceId?: string }>();
  const [searchParams] = useSearchParams();
  const requestedResource = searchParams.get('resource') || undefined;
  const navRef = useRef<HTMLElement | null>(null);

  const activeService = getPlaygroundById(serviceId);
  const ActiveComponent = activeService.component;

  useEffect(() => {
    const activeLink = navRef.current?.querySelector<HTMLElement>("[aria-current='page']");
    activeLink?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [activeService.id]);

  if (!serviceId) {
    const targetId = findPlaygroundIdForResource(requestedResource);
    const query = requestedResource ? `?resource=${encodeURIComponent(requestedResource)}` : '';
    return <Navigate to={`/playground/${targetId}${query}`} replace />;
  }

  return (
    <div className="grid gap-5">
      <section className="rounded-xl border border-border bg-surface p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="m-0 text-xl font-bold">Service Playgrounds</h2>
            <p className="mt-1 mb-0 text-sm text-muted">
              Each microservice has its own tailored request builder, custom controls, and live response preview.
            </p>
          </div>
          {!apiKey && (
            <Link
              to="/auth"
              className="inline-flex items-center rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-semibold text-accent no-underline"
            >
              Need a free key? Sign up →
            </Link>
          )}
        </div>

        <div className="mt-4">
          <label htmlFor="shared-api-key" className="mb-1 block text-sm font-semibold">
            API Key (<code>x-api-key</code>)
          </label>
          <input
            id="shared-api-key"
            name="apiKey"
            type="text"
            autoCorrect="off"
            autoCapitalize="none"
            spellCheck={false}
            value={apiKey}
            onChange={(e) => onApiKeyChange(e.target.value)}
            placeholder="Paste your aph_live_... key"
            className={inputCls}
          />
        </div>

        <nav
          ref={navRef}
          aria-label="Service playgrounds"
          className="service-nav mt-4 border-b border-border pb-1"
        >
          {PLAYGROUND_SERVICES.map((svc) => (
            <NavLink
              key={svc.id}
              to={`/playground/${svc.id}`}
              className="service-tab inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold text-muted no-underline hover:bg-surface-muted hover:text-text"
            >
              <span>{svc.label}</span>
              <span className="rounded-full border border-border bg-surface-muted px-2 py-0.5 text-[11px] font-mono text-muted">
                :{svc.port}
              </span>
            </NavLink>
          ))}
        </nav>
      </section>

      <section className="rounded-xl border border-border bg-surface p-5">
        <ActiveComponent
          key={activeService.id}
          apiKey={apiKey}
          catalog={catalog}
          initialResource={requestedResource}
          onRequestCompleted={onRequestCompleted}
        />
      </section>
    </div>
  );
}
