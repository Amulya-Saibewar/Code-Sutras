// "use client";

// import Link from "next/link";
// import type { Route } from "next";
// import { Container } from "@/components/container";
// import { Card, CardDesc, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { ArrowRight, Search, Shuffle, FileJson } from "lucide-react";

// export default function Page() {
//   return (
//     <Container>
//       {/* HERO */}
//       <section className="relative overflow-hidden rounded-3xl border border-gray-200 bg-gradient-to-br from-indigo-50 via-white to-emerald-50 p-8 dark:border-gray-800 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
//         <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-500/10" />
//         <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/10" />

//         <div className="relative grid gap-6 md:grid-cols-2">
//           <div>
//             <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1 text-xs font-medium tracking-wide text-indigo-700 shadow-sm dark:border-indigo-900/50 dark:bg-gray-900/80 dark:text-indigo-300">
//               <span>FHIR R4</span>
//               <span>• NAMASTE ↔ ICD-11</span>
//               <span>• Autocomplete / Lookup / Translate</span>
//             </div>

//             <h1 className="text-2xl font-bold tracking-tight md:text-4xl">
//               Code Sutras — NAMASTE ↔ ICD-11
//             </h1>
//             <p className="mt-2 max-w-2xl text-sm text-gray-600 dark:text-gray-300">
//               A production-style terminology layer for Indian EHRs: fast typeahead, clean lookups,
//               smart mappings to ICD-11 (TM2 & MMS), and safe bundle ingest — ready to plug into EMR UI.
//             </p>

//             {/* CTAs */}
//             <div className="mt-6 flex flex-wrap gap-3">
//               <Button asChild>
//                 <Link href={"/suggest" as Route} className="flex items-center gap-2">
//                   Try Autocomplete <ArrowRight className="h-4 w-4" />
//                 </Link>
//               </Button>

//               <Button asChild variant="secondary">
//                 <Link href={"/translate" as Route} className="flex items-center gap-2">
//                   Translate & Map
//                 </Link>
//               </Button>

//               <Button asChild variant="ghost">
//                 <Link href={"/ingest" as Route} className="flex items-center gap-2">
//                   Bundle Ingest
//                 </Link>
//               </Button>
//             </div>
//           </div>

//           <Card className="bg-white/90 dark:bg-gray-900/90">
//             <CardTitle>What you can do</CardTitle>
//             <ul className="mt-3 grid gap-3 text-sm">
//               <li className="flex items-start gap-3">
//                 <Search className="mt-0.5 h-4 w-4 text-indigo-500" />
//                 <span>Typeahead across NAMASTE / ICD-11 TM2 / MMS with filters.</span>
//               </li>
//               <li className="flex items-start gap-3">
//                 <Shuffle className="mt-0.5 h-4 w-4 text-emerald-500" />
//                 <span>Translate a NAMASTE code into ICD-11 with equivalence hints.</span>
//               </li>
//               <li className="flex items-start gap-3">
//                 <FileJson className="mt-0.5 h-4 w-4 text-sky-500" />
//                 <span>
//                   Submit a double-coded <code>Condition</code> bundle with validation.
//                 </span>
//               </li>
//             </ul>
//             {/* <CardDesc>
//               Sample inputs you can try: “Amavata”, “Jwara”, “Sandhivata”, “Kaamalai” (or their codes).
//             </CardDesc> */}
//           </Card>
//         </div>
//       </section>

//       {/* FEATURE CARDS */}
//       <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
//         <Card>
//           <CardTitle>Autocomplete</CardTitle>
//           <CardDesc>
//             Unified suggestion endpoint with system tags and displays that fit diagnosis pickers.
//           </CardDesc>
//           <div className="mt-4">
//             <Button asChild variant="secondary">
//               <Link href={"/suggest" as Route} className="flex items-center gap-2">
//                 Open Autocomplete <ArrowRight className="h-4 w-4" />
//               </Link>
//             </Button>
//           </div>
//         </Card>

//         <Card>
//           <CardTitle>Translate & Map</CardTitle>
//           <CardDesc>
//             $translate maps NAMASTE → ICD-11 (TM2 & MMS) and returns equivalence (relatedto, narrower, …).
//           </CardDesc>
//           <div className="mt-4">
//             <Button asChild variant="secondary">
//               <Link href={"/translate" as Route} className="flex items-center gap-2">
//                 Translate a code <ArrowRight className="h-4 w-4" />
//               </Link>
//             </Button>
//           </div>
//         </Card>

//         <Card>
//           <CardTitle>Bundle Ingest</CardTitle>
//           <CardDesc>
//             Post a <code>Bundle</code> containing a double-coded <code>Condition</code>. The UI shows a clean summary
//             and keeps raw FHIR for auditors.
//           </CardDesc>
//           <div className="mt-4">
//             <Button asChild variant="secondary">
//               <Link href={"/ingest" as Route} className="flex items-center gap-2">
//                 Submit a bundle <ArrowRight className="h-4 w-4" />
//               </Link>
//             </Button>
//           </div>
//         </Card>
//       </section>
//     </Container>
//   );
// }

// app/page.tsx
"use client";

import Link from "next/link";
import type { Route } from "next";
import { Container } from "@/components/container";
import { Card, CardDesc, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  Search,
  FileSearch,
  Shuffle,
  ShieldCheck,
  FileJson,
} from "lucide-react";

export default function Page() {
  return (
    <Container>
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-gray-200 bg-gradient-to-br from-indigo-50 via-white to-emerald-50 p-8 dark:border-gray-800 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900">
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-500/10" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl dark:bg-emerald-500/10" />

        <div className="relative grid gap-6 md:grid-cols-2">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1 text-xs font-medium tracking-wide text-indigo-700 shadow-sm dark:border-indigo-900/50 dark:bg-gray-900/80 dark:text-indigo-300">
              <span>FHIR R4</span>
              <span>• NAMASTE ↔ ICD-11</span>
              <span>• Autocomplete / Lookup / Translate / Validate</span>
            </div>

            <h1 className="text-2xl font-bold tracking-tight md:text-4xl">
              Code Sutras — NAMASTE ↔ ICD-11
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-gray-600 dark:text-gray-300">
              A production-style terminology layer for Indian EHRs: fast
              typeahead, clean lookups, smart mappings to ICD-11 (TM2 & MMS),
              version-locked validation, and safe bundle ingest — ready to plug
              into EMR UI.
            </p>

            {/* CTAs */}
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link
                  href={"/suggest" as Route}
                  className="flex items-center gap-2"
                >
                  Try Autocomplete <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>

              <Button asChild variant="secondary">
                <Link
                  href={"/lookup" as Route}
                  className="flex items-center gap-2"
                >
                  Lookup a code
                </Link>
              </Button>

              <Button asChild variant="secondary">
                <Link
                  href={"/translate" as Route}
                  className="flex items-center gap-2"
                >
                  Translate & Map
                </Link>
              </Button>

              <Button asChild variant="secondary">
                <Link
                  href={"/validate" as Route}
                  className="flex items-center gap-2"
                >
                  Validate (version-locked)
                </Link>
              </Button>

              <Button asChild variant="ghost">
                <Link
                  href={"/ingest" as Route}
                  className="flex items-center gap-2"
                >
                  Bundle Ingest
                </Link>
              </Button>
            </div>
          </div>

          <Card className="bg-white/90 dark:bg-gray-900/90">
            <CardTitle>What you can do</CardTitle>
            <ul className="mt-3 grid gap-3 text-sm">
              <li className="flex items-start gap-3">
                <Search className="mt-0.5 h-4 w-4 text-indigo-500" />
                <span>
                  Typeahead across NAMASTE / ICD-11 TM2 / MMS with filters.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FileSearch className="mt-0.5 h-4 w-4 text-purple-500" />
                <span>
                  Lookup details for a code (display, designations, system,
                  version).
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Shuffle className="mt-0.5 h-4 w-4 text-emerald-500" />
                <span>
                  Translate NAMASTE ↔ ICD-11 with equivalence hints (relatedto,
                  narrower, …).
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldCheck className="mt-0.5 h-4 w-4 text-teal-600" />
                <span>
                  Validate codes against a specific release version for safe
                  clinical rollouts.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FileJson className="mt-0.5 h-4 w-4 text-sky-500" />
                <span>
                  Submit a double-coded <code>Condition</code> bundle with
                  validation.
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card>
          <CardTitle>Autocomplete</CardTitle>
          <CardDesc>
            Unified suggestion endpoint with system tags and clean displays for
            diagnosis pickers.
          </CardDesc>
          <div className="mt-4">
            <Button asChild variant="secondary">
              <Link
                href={"/suggest" as Route}
                className="flex items-center gap-2"
              >
                Open Autocomplete <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Card>

        <Card>
          <CardTitle>Lookup</CardTitle>
          <CardDesc>
            `$lookup` returns human-friendly details and designations for a
            code.
          </CardDesc>
          <div className="mt-4">
            <Button asChild variant="secondary">
              <Link
                href={"/lookup" as Route}
                className="flex items-center gap-2"
              >
                Open Lookup <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Card>

        <Card>
          <CardTitle>Translate & Map</CardTitle>
          <CardDesc>
            `$translate` maps NAMASTE ↔ ICD-11 (TM2 & MMS) and returns
            equivalence.
          </CardDesc>
          <div className="mt-4">
            <Button asChild variant="secondary">
              <Link
                href={"/translate" as Route}
                className="flex items-center gap-2"
              >
                Translate a code <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Card>
      </section>

      <section className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardTitle>Validate (version-locked)</CardTitle>
          <CardDesc>
            <code>$validate-code</code> checks a code against the server’s
            current release; pass a <code>version</code> to enforce a pinned
            rollout.
          </CardDesc>

          <div className="mt-4">
            <Button asChild variant="secondary">
              <Link
                href={"/validate" as Route}
                className="flex items-center gap-2"
              >
                Validate a code <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Card>

        <Card>
          <CardTitle>Bundle Ingest</CardTitle>
          <CardDesc>
            Post a <code>Bundle</code> with a double-coded{" "}
            <code>Condition</code>. The UI shows a clean summary and keeps raw
            FHIR for auditors.
          </CardDesc>
          <div className="mt-4">
            <Button asChild variant="secondary">
              <Link
                href={"/ingest" as Route}
                className="flex items-center gap-2"
              >
                Submit a bundle <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </Card>
      </section>
    </Container>
  );
}
