export type ScenarioRow = {
  label: string;
  currentCost: string;
  optimizedCost: string;
  savings: string;
  recommendation: string;
};

export type ScenarioTableProps = {
  title: string;
  description?: string;
  rows: ScenarioRow[];
};

export function ScenarioTable({ title, description, rows }: ScenarioTableProps) {
  return (
    <section className="rounded-3xl border border-black/5 bg-[var(--surface)] p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-semibold tracking-tight text-[var(--foreground)]">{title}</h2>
        {description ? (
          <p className="mt-2 max-w-3xl text-sm text-[var(--muted-foreground)]">{description}</p>
        ) : null}
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-[var(--muted-foreground)]">
            <tr className="border-b border-black/10">
              <th className="py-3 pr-6 font-medium">Scenario</th>
              <th className="py-3 pr-6 font-medium">Current</th>
              <th className="py-3 pr-6 font-medium">Optimized</th>
              <th className="py-3 pr-6 font-medium">Savings</th>
              <th className="py-3 font-medium">Recommendation</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-black/5 last:border-0">
                <td className="py-4 pr-6 font-medium text-[var(--foreground)]">{row.label}</td>
                <td className="py-4 pr-6 text-[var(--muted-foreground)]">{row.currentCost}</td>
                <td className="py-4 pr-6 text-[var(--foreground)]">{row.optimizedCost}</td>
                <td className="py-4 pr-6 font-semibold text-[var(--success)]">{row.savings}</td>
                <td className="py-4 text-[var(--muted-foreground)]">{row.recommendation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
