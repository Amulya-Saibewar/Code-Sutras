"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { Container } from "@/components/container";
import { Card, CardDesc, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Alert } from "@/components/ui/alert";

const schema = z.object({
  patient: z.string().min(6, "Provide ABHA-like Patient ID"),
  namaste: z.string().min(3, "NAMASTE code is required"),
  icd11: z.string().min(2, "ICD-11 code is required"),
});
type Form = z.infer<typeof schema>;

export default function IngestPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(schema),
    defaultValues: { patient: "ABHA-26xxxxxxxxxx" },
  });
  const [resp, setResp] = useState<any | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const onSubmit = async (data: Form) => {
    setErr(null);
    setResp(null);
    try {
      const res = await fetch("/api/ingest/bundle", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setResp(await res.json());
    } catch (e: any) {
      setErr(e.message ?? "Failed");
    }
  };

  // Build a human-friendly summary from the response JSON
  const summarize = (r: any) => {
    try {
      const condition = r?.bundle?.entry?.find(
        (e: any) => e?.resource?.resourceType === "Condition"
      )?.resource;
      const patient =
        condition?.subject?.reference?.replace(/^Patient\//, "") ?? "—";
      const recorded = condition?.recordedDate
        ? new Date(condition.recordedDate).toLocaleString()
        : "—";
      const coding = condition?.code?.coding ?? [];
      const namaste =
        coding.find((c: any) =>
          String(c.system).includes("terminology.example.gov.in")
        ) ?? {};
      const icd11 =
        coding.find((c: any) => String(c.system).includes("id.who.int/icd")) ??
        {};
      return {
        patient,
        recorded,
        namaste: {
          code: namaste.code ?? "—",
          display: namaste.display ?? "—",
        },
        icd11: { code: icd11.code ?? "—", display: icd11.display ?? "—" },
      };
    } catch {
      return null;
    }
  };

  return (
    <Container>
      <Card>
        <CardTitle>Bundle Ingest (Double-coded Condition)</CardTitle>
        <CardDesc>
          Enter one NAMASTE code and one ICD-11 code and submit.
        </CardDesc>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-3">
          <div className="grid gap-2 md:grid-cols-3">
            <div>
              <label className="text-xs">Patient ID</label>
              <Input placeholder="ABHA-26xxxxxxxxxx" {...register("patient")} />
              {errors.patient && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.patient.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs">NAMASTE code</label>
              <Input placeholder="NAM-AYU-000123" {...register("namaste")} />
              {errors.namaste && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.namaste.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs">ICD-11 code</label>
              <Input placeholder="XM0001 or FA01.01" {...register("icd11")} />
              {errors.icd11 && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.icd11.message}
                </p>
              )}
            </div>
          </div>

          <Button type="submit">Submit bundle</Button>
        </form>

        {err && (
          <div className="mt-6">
            <Alert title="Ingest failed">{err}</Alert>
          </div>
        )}

        {resp && (() => {
          const s = summarize(resp);
          return (
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl border border-gray-200 bg-white/90 p-6 shadow-soft dark:bg-gray-900/90 dark:border-gray-800">
                <h3 className="text-lg font-semibold mb-3">Submission summary</h3>
                <div className="grid gap-3 md:grid-cols-2 text-sm">
                  <div>
                    <div className="text-xs text-gray-500">Patient</div>
                    <div className="font-medium">{s?.patient}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Recorded</div>
                    <div className="font-medium">{s?.recorded}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">NAMASTE</div>
                    <div className="font-medium">
                      {s?.namaste?.display}{" "}
                      <span className="text-xs text-gray-500">
                        ({s?.namaste?.code})
                      </span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">ICD-11</div>
                    <div className="font-medium">
                      {s?.icd11?.display}{" "}
                      <span className="text-xs text-gray-500">
                        ({s?.icd11?.code})
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <details className="rounded-2xl border p-4 text-sm dark:border-gray-800">
                <summary className="cursor-pointer font-medium">
                  View raw FHIR payload
                </summary>
                <pre className="mt-3 overflow-auto text-xs bg-gray-100 dark:bg-gray-950 p-3 rounded-xl">
                  {JSON.stringify(resp, null, 2)}
                </pre>
              </details>
            </div>
          );
        })()}
      </Card>
    </Container>
  );
}
