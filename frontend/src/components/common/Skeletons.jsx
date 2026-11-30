export function ProductCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-sand/70 overflow-hidden animate-pulse">
      <div className="aspect-[3/4] bg-sand/40" />
      <div className="p-4 space-y-3">
        <div className="h-3 bg-sand/50 rounded w-1/3" />
        <div className="h-5 bg-sand/60 rounded w-3/4" />
        <div className="h-4 bg-sand/50 rounded w-1/2" />
      </div>
    </div>
  );
}

export function TableRowSkeleton({ cols = 5 }) {
  return (
    <tr className="animate-pulse border-b border-sand/40">
      {Array.from({ length: cols }).map((_, i) => (
        <td key={i} className="px-4 py-4">
          <div className="h-4 bg-sand/50 rounded w-3/4" />
        </td>
      ))}
    </tr>
  );
}
