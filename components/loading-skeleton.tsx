export function SkeletonRow() {
return <div className="skeleton h-5 w-full rounded-md bg-gray-200/60 dark:bg-gray-800" />;
}
export function SkeletonCard() {
return (
<div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-soft dark:bg-gray-900 dark:border-gray-800">
<div className="space-y-3">
<SkeletonRow />
<SkeletonRow />
<SkeletonRow />
</div>
</div>
);
}