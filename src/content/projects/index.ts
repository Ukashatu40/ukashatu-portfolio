import type { Project } from "@/types/project";

import { doubleEntryLedger } from "./double-entry-ledger";
import { financialSystemOfRecord } from "./financial-system-of-record";
import { fraudDetectionArchitecture } from "./fraud-detection-architecture";
import { highThroughputPayments } from "./high-throughput-payments";
import { inventoryManagement } from "./inventory-management";
import { kycAmlOrchestrator } from "./kyc-aml-orchestrator";
import { landfall } from "./landfall";
import { notificationEngine } from "./notification-engine";
import { paymentOrchestration } from "./payment-orchestration";
import { d3DataVisualization, ecomFiltering, printForge } from "./course";
import { ledgerOpsConsole, paymentConsoles, payscaleConsoles, zareConsole } from "./frontends";
import { cryptoWeatherNexus, eduLink360, foodDiscovery, smartTravelInsights } from "./supporting";
import { telecomSubscriberPlatform } from "./telecom-subscriber-platform";

/**
 * Every published project. The reconciliation engine is deliberately absent until its
 * release is cleared (docs/portfolio-content-plan.md §3, "Gated").
 */
export const allProjects: readonly Project[] = [
  doubleEntryLedger,
  paymentOrchestration,
  notificationEngine,
  telecomSubscriberPlatform,
  financialSystemOfRecord,
  kycAmlOrchestrator,
  highThroughputPayments,
  landfall,
  inventoryManagement,
  fraudDetectionArchitecture,
  smartTravelInsights,
  eduLink360,
  foodDiscovery,
  cryptoWeatherNexus,
  ledgerOpsConsole,
  paymentConsoles,
  zareConsole,
  payscaleConsoles,
  printForge,
  ecomFiltering,
  d3DataVisualization,
];
