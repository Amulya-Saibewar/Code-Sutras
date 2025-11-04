"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Container } from "@/components/container";
import { Card, CardDesc, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";

const schema = z.object({
  system: z.enum(["namaste", "tm2", "mms"], { required_error: "Pick a system" }),
  code: z.string().min(2, "Enter a code"),
});
type Form = z.infer<typeof schema>;

function parseLookup(resp: any) {
  const params: any[] = resp?.parameter ?? [];
  const ok = !!params.find((p) => p?.name === "result" && p?.valueBoolean === true);
  if (!ok) return { ok, display: "—", hi: undefined, coding: undefined };

  const get = (name: string) => params.find((p) => p?.name === name);
  const display = get("display")?.valueString ?? "—";
  const designation = params.find((p) => p?.name === "designation");
  const hi = designation?.part?.find((x: any) => x?.name === "value")?.valueString;
  const coding = get("coding")?.valueCoding;

  return { ok, display, hi, coding };
}

export default function LookupPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { system: "namaste" },
  });
  const [resp, setResp] = useState<any | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: Form) => {
    setErr(null); setResp(null);
    startTransition(async () => {
      try {
        const params = new URLSearchParams({ system: data.system, code: data.code }).toString();
        const res = await fetch(`/api/fhir/CodeSystem/$lookup?${params}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setResp(await res.json());
      } catch (e: any) { setErr(e.message ?? "Failed"); }
    });
  };

  const summary = resp ? parseLookup(resp) : null;

  return (
    <Container>
      <Card>
        <CardTitle>Code lookup</CardTitle>
        <CardDesc>Pick a system, enter a code, and view its details.</CardDesc>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-3 md:grid-cols-[200px_1fr_auto]">
          <div className="flex items-center gap-2 text-sm">
            <label className="text-xs w-20">System</label>
            <select
              className="w-full rounded-2xl border border-gray-300 bg-white/80 px-3 py-2 text-sm dark:bg-gray-900 dark:border-gray-800"
              {...register("system")}
            >
              <option value="namaste">NAMASTE</option>
              <option value="tm2">ICD-11 TM2</option>
              <option value="mms">ICD-11 MMS</option>
            </select>
          </div>

          <div>
            <Input placeholder="e.g., NAM-AYU-000123 or FA23.10" {...register("code")} />
            {errors.code && <p className="mt-1 text-xs text-red-600">{errors.code.message}</p>}
          </div>

          <Button type="submit" disabled={isPending}>{isPending ? "Looking up…" : "Lookup"}</Button>
        </form>

        {err && (
          <div className="mt-6">
            <Alert title="Lookup failed">{err}</Alert>
          </div>
        )}

        {summary && (
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl border border-gray-200 bg-white/90 p-6 shadow-soft dark:bg-gray-900/90 dark:border-gray-800">
              {summary.ok ? (
                <div className="grid gap-3 md:grid-cols-2 text-sm">
                  <div>
                    <div className="text-xs text-gray-500">Display</div>
                    <div className="font-medium">{summary.display}</div>
                  </div>
                  {summary.hi && (
                    <div>
                      <div className="text-xs text-gray-500">Local language</div>
                      <div className="font-medium">{summary.hi}</div>
                    </div>
                  )}
                  {summary.coding && (
                    <>
                      <div>
                        <div className="text-xs text-gray-500">System</div>
                        <div className="font-medium break-all">{summary.coding.system}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500">Code</div>
                        <div className="font-medium">{summary.coding.code}</div>
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  No concept found for the given system/code in the sandbox dataset.
                </div>
              )}
            </div>

            <details className="rounded-2xl border p-4 text-sm dark:border-gray-800">
              <summary className="cursor-pointer font-medium">View raw response</summary>
              <pre className="mt-3 overflow-auto text-xs bg-gray-100 dark:bg-gray-950 p-3 rounded-xl">
                {JSON.stringify(resp, null, 2)}
              </pre>
            </details>
          </div>
        )}
      </Card>
    </Container>
  );
}
