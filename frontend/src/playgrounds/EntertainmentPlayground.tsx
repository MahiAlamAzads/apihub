import { useEffect, useId, useState, type FormEvent } from 'react';
import {
  RadioFieldset,
  ResponsePanel,
  SimulationDetails,
  SnippetPanel,
  StatsSummaryCard,
  buildQueryString,
  buttonPrimaryCls,
  buttonSecondaryCls,
  extractItems,
  getOrigin,
  inputCls,
  runGatewayRequest,
  selectCls,
  type PlaygroundProps,
  type RequestResult,
} from './shared';

type EntertainmentResource = 'jokes' | 'quotes' | 'movies' | 'recipes';
type EntertainmentAction = 'list' | 'random' | 'byId' | 'stats';

const RESOURCE_OPTIONS: Array<{ value: EntertainmentResource; label: string }> = [
  { value: 'jokes', label: 'Jokes (60)' },
  { value: 'quotes', label: 'Quotes' },
  { value: 'movies', label: 'Movies' },
  { value: 'recipes', label: 'Recipes' },
];

export function EntertainmentPlayground({ apiKey, initialResource, onRequestCompleted }: PlaygroundProps) {
  const headingId = useId();
  const [resource, setResource] = useState<EntertainmentResource>(
    RESOURCE_OPTIONS.some((o) => o.value === initialResource) ? (initialResource as EntertainmentResource) : 'jokes'
  );
  const [action, setAction] = useState<EntertainmentAction>('random');
  const [itemId, setItemId] = useState('1');
  const [jokeCategory, setJokeCategory] = useState('');
  const [movieGenre, setMovieGenre] = useState('');
  const [ratingGte, setRatingGte] = useState('');
  const [difficulty, setDifficulty] = useState('');
  const [caloriesLte, setCaloriesLte] = useState('');
  const [search, setSearch] = useState('');
  const [count, setCount] = useState('3');
  const [delay, setDelay] = useState('');
  const [simStatus, setSimStatus] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RequestResult | null>(null);

  useEffect(() => {
    if (initialResource && RESOURCE_OPTIONS.some((o) => o.value === initialResource)) {
      setResource(initialResource as EntertainmentResource);
    }
  }, [initialResource]);

  let basePath = `/api/v1/entertainment/${resource}`;
  let qs = '';

  if (action === 'byId') {
    basePath = `/api/v1/entertainment/${resource}/${encodeURIComponent(itemId.trim() || '1')}`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'stats') {
    basePath = `/api/v1/entertainment/${resource}/stats`;
    qs = buildQueryString({ delay, status: simStatus });
  } else if (action === 'random') {
    basePath = `/api/v1/entertainment/${resource}/random`;
    qs = buildQueryString({
      count,
      category: resource === 'jokes' ? jokeCategory : undefined,
      delay,
      status: simStatus,
    });
  } else {
    qs = buildQueryString({
      limit: count,
      q: search,
      category: resource === 'jokes' ? jokeCategory : undefined,
      genre: resource === 'movies' ? movieGenre : undefined,
      rating_gte: resource === 'movies' ? ratingGte : undefined,
      difficulty: resource === 'recipes' ? difficulty : undefined,
      calories_lte: resource === 'recipes' ? caloriesLte : undefined,
      delay,
      status: simStatus,
    });
  }

  const fullPath = `${basePath}${qs}`;
  const snippet = `fetch("${getOrigin()}${fullPath}", {
  headers: {
    "x-api-key": "${apiKey || 'YOUR_FREE_API_KEY'}"
  }
})
  .then(res => res.json())
  .then(data => console.log(data));`;

  async function handleRun(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    const res = await runGatewayRequest({
      path: fullPath,
      method: 'GET',
      apiKey,
      onRequestCompleted,
    });
    setResult(res);
    setLoading(false);
  }

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 id={headingId} className="m-0 text-lg font-bold">
            Entertainment &amp; Fun Playground
          </h3>
          <p className="m-0 mt-0.5 text-xs text-muted">
            60 programming &amp; tech jokes, quotes, movies, and recipes on port 4005.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setResource('jokes');
              setAction('random');
              setJokeCategory('programming');
              setCount('3');
            }}
          >
            3 Programming Jokes
          </button>
          <button
            type="button"
            className={buttonSecondaryCls}
            onClick={() => {
              setResource('quotes');
              setAction('random');
              setCount('1');
            }}
          >
            Random Quote
          </button>
        </div>
      </div>

      <form aria-labelledby={headingId} onSubmit={handleRun} className="grid gap-4">
        <RadioFieldset
          legend="Resource"
          name="ent-resource"
          value={resource}
          options={RESOURCE_OPTIONS}
          onChange={setResource}
        />

        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-4">
          <div>
            <label htmlFor="ent-action" className="mb-1 block text-xs font-semibold text-muted">
              Operation
            </label>
            <select id="ent-action" name="action" value={action} onChange={(e) => setAction(e.target.value as EntertainmentAction)} className={selectCls}>
              <option value="random">Surprise Me (GET /random)</option>
              <option value="list">List &amp; Filter (GET)</option>
              <option value="byId">Single Item by ID (GET)</option>
              <option value="stats">Dataset Stats (GET)</option>
            </select>
          </div>

          {action === 'byId' && (
            <div>
              <label htmlFor="ent-id" className="mb-1 block text-xs font-semibold text-muted">
                Item ID
              </label>
              <input id="ent-id" name="id" type="text" inputMode="numeric" value={itemId} onChange={(e) => setItemId(e.target.value)} className={inputCls} />
            </div>
          )}

          {(action === 'random' || action === 'list') && (
            <div>
              <label htmlFor="ent-count" className="mb-1 block text-xs font-semibold text-muted">
                {action === 'random' ? 'Count (?count=)' : 'Limit (?limit=)'}
              </label>
              <input id="ent-count" name="count" type="number" min={1} max={60} value={count} onChange={(e) => setCount(e.target.value)} className={inputCls} />
            </div>
          )}

          {resource === 'jokes' && (action === 'random' || action === 'list') && (
            <div>
              <label htmlFor="ent-joke-cat" className="mb-1 block text-xs font-semibold text-muted">
                Joke Category (?category=)
              </label>
              <select id="ent-joke-cat" name="category" value={jokeCategory} onChange={(e) => setJokeCategory(e.target.value)} className={selectCls}>
                <option value="">All Categories</option>
                <option value="programming">programming</option>
                <option value="tech">tech</option>
                <option value="dad">dad</option>
                <option value="pun">pun</option>
                <option value="science">science</option>
                <option value="general">general</option>
              </select>
            </div>
          )}

          {action === 'list' && (
            <>
              <div>
                <label htmlFor="ent-search" className="mb-1 block text-xs font-semibold text-muted">
                  Search (?q=)
                </label>
                <input
                  id="ent-search"
                  name="q"
                  type="text"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="keyword..."
                  className={inputCls}
                />
              </div>

              {resource === 'movies' && (
                <>
                  <div>
                    <label htmlFor="ent-genre" className="mb-1 block text-xs font-semibold text-muted">
                      Genre (?genre=)
                    </label>
                    <input
                      id="ent-genre"
                      name="genre"
                      type="text"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={movieGenre}
                      onChange={(e) => setMovieGenre(e.target.value)}
                      placeholder="sci-fi, drama..."
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="ent-rating" className="mb-1 block text-xs font-semibold text-muted">
                      Min Rating (?rating_gte=)
                    </label>
                    <input id="ent-rating" name="rating_gte" type="number" step="0.1" min={0} max={10} value={ratingGte} onChange={(e) => setRatingGte(e.target.value)} placeholder="7.5" className={inputCls} />
                  </div>
                </>
              )}

              {resource === 'recipes' && (
                <>
                  <div>
                    <label htmlFor="ent-diff" className="mb-1 block text-xs font-semibold text-muted">
                      Difficulty (?difficulty=)
                    </label>
                    <select id="ent-diff" name="difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className={selectCls}>
                      <option value="">All</option>
                      <option value="easy">easy</option>
                      <option value="medium">medium</option>
                      <option value="hard">hard</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="ent-cal" className="mb-1 block text-xs font-semibold text-muted">
                      Max Calories (?calories_lte=)
                    </label>
                    <input id="ent-cal" name="calories_lte" type="number" min={0} value={caloriesLte} onChange={(e) => setCaloriesLte(e.target.value)} placeholder="600" className={inputCls} />
                  </div>
                </>
              )}
            </>
          )}
        </div>

        <SimulationDetails delay={delay} status={simStatus} onDelayChange={setDelay} onStatusChange={setSimStatus} />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <code className="text-xs">GET {fullPath}</code>
          <button type="submit" disabled={loading} className={buttonPrimaryCls}>
            {loading ? 'Sending...' : 'Send Entertainment Request'}
          </button>
        </div>
      </form>

      <SnippetPanel snippet={snippet} />

      <ResponsePanel
        result={result}
        loading={loading}
        renderPreview={(data) => {
          if (action === 'stats') return <StatsSummaryCard data={data} />;
          const items = extractItems(data);
          if (!items.length) return null;
          return (
            <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-3">
              {items.map((item, idx) => (
                <div key={String(item.id ?? idx)} className="rounded-xl border border-border bg-surface-muted/40 p-4 text-sm">
                  {'setup' in item && (
                    <>
                      <div className="mb-1 text-xs font-semibold uppercase text-accent">{String(item.category ?? 'joke')}</div>
                      <p className="m-0 font-semibold">{String(item.setup)}</p>
                      <p className="mt-2 mb-0 text-muted">{String(item.punchline)}</p>
                    </>
                  )}
                  {'quote' in item && (
                    <blockquote className="m-0">
                      <p className="m-0 italic">“{String(item.quote)}”</p>
                      <footer className="mt-2 text-xs font-semibold text-muted">— {String(item.author ?? 'Unknown')}</footer>
                    </blockquote>
                  )}
                  {'title' in item && !('setup' in item) && (
                    <>
                      <div className="flex items-start justify-between gap-2">
                        <strong>{String(item.title)}</strong>
                        {'rating' in item && (
                          <span className="rounded-full border border-border bg-surface px-2 py-0.5 text-xs font-semibold text-accent">
                            ★ {String(item.rating)}
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 flex flex-wrap gap-2 text-xs text-muted">
                        {'genre' in item && <span>{String(item.genre)}</span>}
                        {'year' in item && <span>{String(item.year)}</span>}
                        {'cuisine' in item && <span>{String(item.cuisine)}</span>}
                        {'difficulty' in item && <span>{String(item.difficulty)}</span>}
                        {'calories' in item && <span>{String(item.calories)} kcal</span>}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          );
        }}
      />
    </div>
  );
}
