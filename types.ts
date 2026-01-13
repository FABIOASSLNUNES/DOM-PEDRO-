
export interface MetricData {
  label: string;
  value: string;
  change: number;
  isPositive: boolean;
  color: string;
  chartData: { date: string; value: number }[];
}

export interface InsightReport {
  executiveSummary: string;
  highlights: string[];
  challenges: string[];
  recommendations: string[];
}
