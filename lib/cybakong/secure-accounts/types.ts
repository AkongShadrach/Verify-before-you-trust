import type { ReactNode } from "react";

/**
 * Secure Accounts content retains React formatting from the existing guides.
 * Completion is learner-reported and never represents an account security scan.
 */
export type SecureAccountStep = ReactNode;

export type SecureAccountTopic = {
  id: string;
  title: string;
  summary: string;
  steps: SecureAccountStep[];
  verify: ReactNode;
  warning?: ReactNode;
  recovery?: ReactNode;
  lastReviewed?: string;
};

export type SecureAccountService = {
  id: string;
  name: string;
  description: string;
  topics: SecureAccountTopic[];
  safetyNote?: ReactNode;
};

export type SecureAccountCategory = {
  id: string;
  title: string;
  description: string;
  services: SecureAccountService[];
};

export type SecureAccountProgress = {
  completedTopicIds: string[];
  updatedAt: string;
};
