// "use client";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Container } from "@/components/container";
// import { Card, CardDesc, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Alert } from "@/components/ui/alert";
// import { useState, useTransition } from "react";


// const schema = z.object({
// code: z.string().min(3, "Enter a NAMASTE code (e.g., NAM-AYU-000123)")
// });


// type Form = z.infer<typeof schema>;


// export default function TranslatePage() {
// const { register, handleSubmit, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema) });
// const [resp, setResp] = useState<any | null>(null);
// const [isPending, startTransition] = useTransition();
// const [err, setErr] = useState<string | null>(null);


// const onSubmit = (data: Form) => {
// setErr(null); setResp(null);
// startTransition(async () => {
// try {
// const res = await fetch("/api/fhir/ConceptMap/$translate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ code: data.code }) });
// if (!res.ok) throw new Error(`HTTP ${res.status}`);
// setResp(await res.json());
// } catch (e: any) { setErr(e.message ?? "Failed"); }
// });
// };


// return (
// <Container>
// <Card>
// <CardTitle>Translate NAMASTE → ICD‑11</CardTitle>
// <CardDesc>Supported demo codes: NAM-AYU-000123 (Amavata), NAM-AYU-000045 (Jwara), NAM-AYU-000301 (Sandhivata), NAM-SID-000210 (Kaamalai)</CardDesc>
// <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
// <div>
// <Input placeholder="NAM-AYU-000123" {...register("code")} />
// {errors.code && <p className="mt-1 text-xs text-red-600">{errors.code.message}</p>}
// </div>
// <Button type="submit">Translate</Button>
// </form>


// {isPending && <div className="mt-6 text-sm text-gray-500">Translating…</div>}
// {err && <div className="mt-6"><Alert title="Translation failed">{err}</Alert></div>}


// {resp && (
// <div className="mt-6 rounded-2xl border p-4 text-sm dark:border-gray-800">
// <div className="font-medium mb-2">Result</div>
// <pre className="overflow-auto text-xs bg-gray-100 dark:bg-gray-950 p-3 rounded-xl">{JSON.stringify(resp, null, 2)}</pre>
// </div>
// )}
// </Card>
// </Container>
// );
// }


// "use client";

// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { Container } from "@/components/container";
// import { Card, CardDesc, CardTitle } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Alert } from "@/components/ui/alert";
// import { useState, useTransition } from "react";

// const schema = z.object({
//   code: z.string().min(3, "Enter a NAMASTE code (e.g., NAM-AYU-000123)"),
// });
// type Form = z.infer<typeof schema>;

// type Match = {
//   equivalence: string;
//   concept: { system: string; code: string; display: string };
// };

// function parseTranslate(resp: any): { ok: boolean; matches: Match[] } {
//   // Expecting a FHIR Parameters like:
//   // { parameter: [ {name:"result", valueBoolean:true}, {name:"match", part:[...]} ... ] }
//   const params: any[] = resp?.parameter ?? [];
//   const ok = !!params.find((p) => p?.name === "result" && p?.valueBoolean === true);

//   const matches: Match[] = params
//     .filter((p) => p?.name === "match")
//     .map((p) => {
//       const parts = p?.part ?? [];
//       const eq = parts.find((x: any) => x?.name === "equivalence")?.valueCode ?? "relatedto";
//       const coding = parts.find((x: any) => x?.name === "concept")?.valueCoding ?? {};
//       return {
//         equivalence: eq,
//         concept: {
//           system: coding.system ?? "—",
//           code: coding.code ?? "—",
//           display: coding.display ?? "—",
//         },
//       };
//     });

//   return { ok, matches };
// }

// export default function TranslatePage() {
//   const { register, handleSubmit, formState: { errors } } = useForm<Form>({
//     resolver: zodResolver(schema),
//   });
//   const [resp, setResp] = useState<any | null>(null);
//   const [isPending, startTransition] = useTransition();
//   const [err, setErr] = useState<string | null>(null);

//   const onSubmit = (data: Form) => {
//     setErr(null);
//     setResp(null);
//     startTransition(async () => {
//       try {
//         const res = await fetch("/api/fhir/ConceptMap/$translate", {
//           method: "POST",
//           headers: { "content-type": "application/json" },
//           body: JSON.stringify({ code: data.code }),
//         });
//         if (!res.ok) throw new Error(`HTTP ${res.status}`);
//         setResp(await res.json());
//       } catch (e: any) {
//         setErr(e.message ?? "Failed");
//       }
//     });
//   };

//   const summary = resp ? parseTranslate(resp) : null;

//   return (
//     <Container>
//       <Card>
//         <CardTitle>Translate NAMASTE → ICD-11</CardTitle>
//         <CardDesc>
//           Sample codes you can try: NAM-AYU-000123 (Amavata), NAM-AYU-000045 (Jwara),
//           NAM-AYU-000301 (Sandhivata), NAM-SID-000210 (Kaamalai)
//         </CardDesc>

//         <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
//           <div>
//             <Input placeholder="NAM-AYU-000123" {...register("code")} />
//             {errors.code && <p className="mt-1 text-xs text-red-600">{errors.code.message}</p>}
//           </div>
//           <Button type="submit" disabled={isPending}>
//             {isPending ? "Translating…" : "Translate"}
//           </Button>
//         </form>

//         {err && (
//           <div className="mt-6">
//             <Alert title="Translation failed">{err}</Alert>
//           </div>
//         )}

//         {summary && (
//           <div className="mt-6 space-y-4">
//             <div className="rounded-3xl border border-gray-200 bg-white/90 p-6 shadow-soft dark:bg-gray-900/90 dark:border-gray-800">
//               <h3 className="text-lg font-semibold mb-3">Mapping results</h3>

//               {!summary.ok || summary.matches.length === 0 ? (
//                 <div className="text-sm text-gray-600 dark:text-gray-300">
//                   No ICD-11 targets found for this code in the sandbox mappings.
//                 </div>
//               ) : (
//                 <ul className="grid gap-3 md:grid-cols-2">
//                   {summary.matches.map((m, i) => (
//                     <li
//                       key={i}
//                       className="rounded-2xl border border-gray-200 p-4 text-sm dark:border-gray-800"
//                     >
//                       <div className="flex items-start justify-between gap-2">
//                         <div className="font-medium">{m.concept.display}</div>
//                         <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-200">
//                           {m.equivalence}
//                         </span>
//                       </div>
//                       <div className="mt-1 text-xs text-gray-500">
//                         {m.concept.system} • {m.concept.code}
//                       </div>
//                     </li>
//                   ))}
//                 </ul>
//               )}
//             </div>

//             <details className="rounded-2xl border p-4 text-sm dark:border-gray-800">
//               <summary className="cursor-pointer font-medium">View raw response</summary>
//               <pre className="mt-3 overflow-auto text-xs bg-gray-100 dark:bg-gray-950 p-3 rounded-xl">
//                 {JSON.stringify(resp, null, 2)}
//               </pre>
//             </details>
//           </div>
//         )}
//       </Card>
//     </Container>
//   );
// }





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

type Direction = "namaste-to-icd" | "icd-to-namaste";

const baseSchema = z.object({
  code: z.string().min(2, "Enter a code"),
  direction: z.enum(["namaste-to-icd", "icd-to-namaste"]),
});
type Form = z.infer<typeof baseSchema>;

type Match = {
  equivalence: string;
  concept: { system: string; code: string; display: string };
};

function parseTranslate(resp: any): { ok: boolean; matches: Match[] } {
  const params: any[] = resp?.parameter ?? [];
  const ok = !!params.find((p) => p?.name === "result" && p?.valueBoolean === true);
  const matches: Match[] = params
    .filter((p) => p?.name === "match")
    .map((p) => {
      const parts = p?.part ?? [];
      const eq = parts.find((x: any) => x?.name === "equivalence")?.valueCode ?? "relatedto";
      const coding = parts.find((x: any) => x?.name === "concept")?.valueCoding ?? {};
      return {
        equivalence: eq,
        concept: {
          system: coding.system ?? "—",
          code: coding.code ?? "—",
          display: coding.display ?? "—",
        },
      };
    });
  return { ok, matches };
}

export default function TranslatePage() {
  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<Form>({
    resolver: zodResolver(baseSchema),
    defaultValues: { direction: "namaste-to-icd", code: "" },
  });

  const direction = watch("direction");
  const [resp, setResp] = useState<any | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const onSubmit = (data: Form) => {
    setErr(null); setResp(null);
    startTransition(async () => {
      try {
        const res = await fetch("/api/fhir/ConceptMap/$translate", {
          method: "POST",
          headers: { "content-type": "application/json" },
          // When reverse, tell the API to translate ICD -> NAMASTE
          body: JSON.stringify({ code: data.code, reverse: data.direction === "icd-to-namaste" }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setResp(await res.json());
      } catch (e: any) { setErr(e.message ?? "Failed"); }
    });
  };

  const summary = resp ? parseTranslate(resp) : null;

  const hint =
    direction === "namaste-to-icd"
      ? 'Sample NAMASTE codes: NAM-AYU-000123 (Amavata), NAM-AYU-000045 (Jwara), NAM-AYU-000301 (Sandhivata), NAM-SID-000210 (Kaamalai)'
      : "Sample ICD-11 codes: XM0001 (TM2 stem), XM0002 (TM2 pattern), FA01.01, FA23.10";

  const placeholder = direction === "namaste-to-icd" ? "NAM-AYU-000123" : "XM0001 or FA01.01";

  return (
    <Container>
      <Card>
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle>
              {direction === "namaste-to-icd" ? "Translate NAMASTE → ICD-11" : "Translate ICD-11 → NAMASTE"}
            </CardTitle>
            <CardDesc>{hint}</CardDesc>
          </div>

          {/* Direction toggle */}
          <div className="inline-flex overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800">
            <button
              type="button"
              className={`px-3 py-1.5 text-sm ${
                direction === "namaste-to-icd"
                  ? "bg-brand text-white"
                  : "bg-transparent text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              }`}
              onClick={() => setValue("direction", "namaste-to-icd")}
            >
              NAMASTE → ICD-11
            </button>
            <button
              type="button"
              className={`px-3 py-1.5 text-sm ${
                direction === "icd-to-namaste"
                  ? "bg-brand text-white"
                  : "bg-transparent text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              }`}
              onClick={() => setValue("direction", "icd-to-namaste")}
            >
              ICD-11 → NAMASTE
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-3 md:grid-cols-[1fr_auto]">
          <div>
            <Input placeholder={placeholder} {...register("code")} />
            {errors.code && <p className="mt-1 text-xs text-red-600">{errors.code.message}</p>}
          </div>
          <Button type="submit" disabled={isPending}>
            {isPending ? "Translating…" : "Translate"}
          </Button>
        </form>

        {err && (
          <div className="mt-6">
            <Alert title="Translation failed">{err}</Alert>
          </div>
        )}

        {summary && (
          <div className="mt-6 space-y-4">
            <div className="rounded-3xl border border-gray-200 bg-white/90 p-6 shadow-soft dark:bg-gray-900/90 dark:border-gray-800">
              <h3 className="text-lg font-semibold mb-3">Mapping results</h3>

              {!summary.ok || summary.matches.length === 0 ? (
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  No targets found for this code in the sandbox mappings.
                </div>
              ) : (
                <ul className="grid gap-3 md:grid-cols-2">
                  {summary.matches.map((m, i) => (
                    <li key={i} className="rounded-2xl border border-gray-200 p-4 text-sm dark:border-gray-800">
                      <div className="flex items-start justify-between gap-2">
                        <div className="font-medium">{m.concept.display}</div>
                        <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                          {m.equivalence}
                        </span>
                      </div>
                      <div className="mt-1 text-xs text-gray-500">
                        {m.concept.system} • {m.concept.code}
                      </div>
                    </li>
                  ))}
                </ul>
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
