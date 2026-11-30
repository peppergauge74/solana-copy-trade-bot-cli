// Solana Copy Trade Bot (v3.3.2) — Execution Engine Configuration (build 02999a69)
export interface StrategyConfig {
  readonly name: string;
  readonly version: string;
  readonly buildId: string;
  readonly maxSlippageBps: number;
  readonly priorityFeeMicroLamports: number;
  readonly simulationMode: boolean;
}

export const defaultConfig: StrategyConfig = {
  name: "Solana Copy Trade Bot",
  version: "v3.3.2",
  buildId: "02999a69",
  maxSlippageBps: 77,
  priorityFeeMicroLamports: 25000,
  simulationMode: false,
};
