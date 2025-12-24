export type NetworkConfig =
  | "base"
  | "base-sepolia"
  | "ethereum"
  | "sepolia"
  | "polygon"
  | "mumbai";

export const PAYMENT_NETWORKS: NetworkConfig[] = [
  "base-sepolia",
  "sepolia",
  "mumbai",
  "base",
  "ethereum",
  "polygon",
];
