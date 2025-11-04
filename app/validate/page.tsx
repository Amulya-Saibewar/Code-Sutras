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
  version: z.string().optional(), // When provided, we enforce version lock on server
});
type Form = z.infer<typeof schema>;

function parse(resp: any) {
  const p: any[] = resp?.parameter ?? [];
  const get = (name: string) => p.find((x) => x?.name === name);
  const ok = !!get("result")?.valueBoolean;
  return {
    ok,
    message: get("message")?.valueString ?? (ok ? "Code is valid." : "Code is not valid."),
    display: get("display")?.valueString ?? "—",
    system: get("system")?.valueUri ?? "—",
    version: get("version")?.valueString ?? "—",
    code: get("code")?.valueCode ?? "—",
  };
}

export default function ValidatePage() {
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { system: "namaste", version: "" },
  });
  const [resp, setResp] = useState<any | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: Form) => {
    setErr(null); setResp(null);
    startTransition(async () => {
      try {
        const params = new URLSearchParams({
          system: data.system,
          code: data.code,
          ...(data.version ? { version: data.version } : {}),
        }).toString();
        const res = await fetch(`/api/fhir/CodeSystem/$validate-code?${params}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setResp(await res.json());
      } catch (e: any) { setErr(e.message ?? "Failed"); }
    });
  };

  const summary = resp ? parse(resp) : null;

  return (
    <Container>
      <Card>
        <CardTitle>Validate a code (version-locked)</CardTitle>
        <CardDesc>
          Enter a system, code, and (optionally) the version your client is pinned to.  
          Examples: NAMASTE <code>NAM-AYU-000123</code>, MMS <code>FA23.10</code>, TM2 <code>XM0001</code>.
        </CardDesc>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-3 md:grid-cols-[160px_1fr_180px_auto]">
          {/* SYSTEM */}
          <div className="flex items-center gap-2 text-sm">
            <label className="text-xs w-16">System</label>
            <select
              className="w-full rounded-2xl border border-gray-300 bg-white/80 px-3 py-2 text-sm dark:bg-gray-900 dark:border-gray-800"
              {...register("system")}
            >
              <option value="namaste">NAMASTE</option>
              <option value="tm2">ICD-11 TM2</option>
              <option value="mms">ICD-11 MMS</option>
            </select>
          </div>

          {/* CODE */}
          <div>
            <Input placeholder="e.g., NAM-AYU-000123 or FA23.10" {...register("code")} />
            {errors.code && <p className="mt-1 text-xs text-red-600">{errors.code.message}</p>}
          </div>

          {/* VERSION (optional) */}
          <div>
            <Input placeholder="e.g., 2025-09-08 (optional)" {...register("version")} />
          </div>

          <Button type="submit" disabled={isPending}>{isPending ? "Validating…" : "Validate"}</Button>
        </form>

        {err && (
          <div className="mt-6">
            <Alert title="Validation failed">{err}</Alert>
          </div>
        )}

        {summary && (
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl border border-gray-200 bg-white/90 p-6 shadow-soft dark:bg-gray-900/90 dark:border-gray-800">
              <div className="grid gap-3 md:grid-cols-2 text-sm">
                <div>
                  <div className="text-xs text-gray-500">Status</div>
                  <div className={`font-medium ${summary.ok ? "text-emerald-600" : "text-red-600"}`}>
                    {summary.ok ? "Valid" : "Invalid"}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Message</div>
                  <div className="font-medium">{summary.message}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">System</div>
                  <div className="font-medium break-all">{summary.system}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Server version</div>
                  <div className="font-medium">{summary.version}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Code</div>
                  <div className="font-medium">{summary.code}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">Display</div>
                  <div className="font-medium">{summary.display}</div>
                </div>
              </div>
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
