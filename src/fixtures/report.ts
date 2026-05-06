import type { MetricCardProps } from "@/components/MetricCard";
import type { ScenarioRow } from "@/components/ScenarioTable";

export const reportMetrics: MetricCardProps[] = [
  {
    label: "Annual savings",
    value: "70 000 zl",
    detail: "Estimated energy cost reduction",
    trend: "-70%",
    icon: "zl",
    tone: "success",
  },
  {
    label: "PV recommendation",
    value: "49 kWp",
    detail: "Simulation baseline",
    trend: "Optimal",
    icon: "PV",
    tone: "primary",
  },
  {
    label: "Battery capacity",
    value: "92 kWh",
    detail: "Highest ROI scenario",
    trend: "4.8 yr",
    icon: "B",
    tone: "accent",
  },
  {
    label: "Grid draw reduction",
    value: "61%",
    detail: "After storage strategy",
    trend: "Lower risk",
    icon: "G",
    tone: "warning",
  },
];

export const scenarioRows: ScenarioRow[] = [
  {
    label: "Current tariff",
    currentCost: "100 000 zl",
    optimizedCost: "42 000 zl",
    savings: "58 000 zl",
    recommendation: "Install PV and battery, keep tariff for now.",
  },
  {
    label: "Dynamic SPOT",
    currentCost: "100 000 zl",
    optimizedCost: "30 000 zl",
    savings: "70 000 zl",
    recommendation: "Best ROI when paired with arbitrage cycles.",
  },
  {
    label: "Backup priority",
    currentCost: "100 000 zl",
    optimizedCost: "36 500 zl",
    savings: "63 500 zl",
    recommendation: "Reserve capacity for critical loads.",
  },
];
