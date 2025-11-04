// "use client";
// startTransition(async () => {
// try {
// const params = new URLSearchParams({ text, systems: Object.entries(systems).filter(([,v])=>v).map(([k])=>k).join(",") });
// const res = await fetch(`/api/terminology/suggest?${params}`);
// if (!res.ok) throw new Error(`HTTP ${res.status}`);
// const j = await res.json();
// setResults(j.contains ?? []);
// } catch (e: any) {
// setErr(e.message ?? "Something went wrong");
// }
// });
// };


// return (
// <Container>
// <Card>
// <CardTitle>Autocomplete (Unified $suggest)</CardTitle>
// <CardDesc>Type a term like <b>Amavata</b> or a code like <b>NAM-AYU-000123</b>. Toggle systems and search.</CardDesc>
// <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
// <Input placeholder="Search text or code…" value={text} onChange={e=>setText(e.target.value)} />
// <Button onClick={onSearch} disabled={!text.trim()}>Search</Button>
// </div>
// <div className="mt-3 flex gap-3 text-sm">
// {(["namaste","tm2","mms"] as const).map(k => (
// <label key={k} className="flex items-center gap-2">
// <input type="checkbox" checked={(systems as any)[k]} onChange={e=>setSystems(s=>({...s, [k]: e.target.checked}))} /> {k.toUpperCase()}
// </label>
// ))}
// </div>


// {isPending && <div className="mt-6"><SkeletonCard /></div>}
// {err && <div className="mt-6"><Alert title="Search failed">{err}</Alert></div>}


// {results && (
// <div className="mt-6 grid gap-3">
// {results.length === 0 ? <div className="text-sm text-gray-500">No matches for this demo set.</div> :
// results.map((r, i) => (
// <div key={i} className="rounded-2xl border p-3 text-sm dark:border-gray-800">
// <div className="font-medium">{r.display} <span className="ml-2 text-xs text-gray-500">[{r.system}]</span></div>
// <div className="text-xs text-gray-500">code: {r.code}</div>
// </div>
// ))}
// </div>
// )}
// </Card>
// </Container>
// );
// }


"use client";

import { useState, useTransition } from "react";
import { Container } from "@/components/container";
import { Card, CardDesc, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";
import { SkeletonCard } from "@/components/loading-skeleton";

type SystemKey = "namaste" | "tm2" | "mms";

export default function SuggestPage() {
  const [text, setText] = useState("");
  const [systems, setSystems] = useState<Record<SystemKey, boolean>>({
    namaste: true,
    tm2: true,
    mms: false,
  });
  const [results, setResults] = useState<any[] | null>(null);
  const [isPending, startTransition] = useTransition();
  const [err, setErr] = useState<string | null>(null);

  const onSearch = () => {
    setErr(null);
    setResults(null);
    startTransition(async () => {
      try {
        // keep key literal types through the pipeline
        const activeSystems = (Object.entries(systems) as [SystemKey, boolean][])
          .filter(([, v]) => v)
          .map(([k]) => k)
          .join(",");

        const params = new URLSearchParams({ text, systems: activeSystems });
        const res = await fetch(`/api/terminology/suggest?${params}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const j = await res.json();
        setResults(j.expansion?.contains ?? []);
      } catch (e: any) {
        setErr(e.message ?? "Something went wrong");
      }
    });
  };

  return (
    <Container>
      <Card>
        <CardTitle>Autocomplete (Unified $suggest)</CardTitle>
        <CardDesc>
          Type a term like <b>Amavata</b> or a code like <b>NAM-AYU-000123</b>. Toggle systems and search.
        </CardDesc>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
          <Input
            placeholder="Search text or code…"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <Button onClick={onSearch} disabled={!text.trim()}>
            Search
          </Button>
        </div>

        <div className="mt-3 flex gap-3 text-sm">
          {(["namaste", "tm2", "mms"] as const).map((k: SystemKey) => (
            <label key={k} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={systems[k]}
                onChange={(e) =>
                  setSystems((s) => ({ ...s, [k]: e.currentTarget.checked }))
                }
              />
              {k.toUpperCase()}
            </label>
          ))}
        </div>

        {isPending && (
          <div className="mt-6">
            <SkeletonCard />
          </div>
        )}
        {err && (
          <div className="mt-6">
            <Alert title="Search failed">{err}</Alert>
          </div>
        )}
        {results && (
          <div className="mt-6 grid gap-3">
            {results.length === 0 ? (
              <div className="text-sm text-gray-500">
                No matches for this demo set.
              </div>
            ) : (
              results.map((r: any, i: number) => (
                <div
                  key={i}
                  className="rounded-2xl border p-3 text-sm dark:border-gray-800"
                >
                  <div className="font-medium">
                    {r.display}{" "}
                    <span className="ml-2 text-xs text-gray-500">
                      [{r.system}]
                    </span>
                  </div>
                  <div className="text-xs text-gray-500">code: {r.code}</div>
                </div>
              ))
            )}
          </div>
        )}
      </Card>
    </Container>
  );
}
