/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MetricDetail {
  id: string;
  title: string;
  value: string;
  subValue: string;
  trend: string;
  iconName: string; // Lucide icon identifier
  description: string;
  breakdown: { label: string; val: string; percent: number }[];
}

export interface InfrastructureProject {
  id: string;
  num: string;
  title: string;
  scale: string;
  phase: string;
  sectorName: string;
  imageUrl: string;
  description: string;
  challenges: string[];
  milestones: string[];
  parameters: { label: string; value: string }[];
  challenge?: string;
  actions?: string[];
  outcome?: string;
}

export interface CareerMilestone {
  id: string;
  years: string;
  title: string;
  description: string;
  achievements: string[];
}

export interface InquireProposal {
  sector: string;
  budgetSAR: number; // in Millions
  timelineMonths: number;
  visionStatement: string;
}
