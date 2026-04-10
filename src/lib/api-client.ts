"use client";

import { useMemo, useSyncExternalStore } from "react";
import {
  actions as seedActions,
  cohorts,
  computeCreatorInsights,
  computeDashboardSummary,
  computeMentorInsights,
  computeOperatorInsights,
  getCohortEngagementTrend,
  learnerDetailMap,
  learners,
  modules,
} from "../../lib/syntheticData";

type Listener = () => void;
const listeners = new Set<Listener>();
const actionsState = structuredClone(seedActions);

function emitChange() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function useStoreVersion() {
  const getSnapshot = () => actionsState.length + actionsState.filter((a) => a.completed).length;
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function getGetActionsQueryKey() {
  return ["actions"] as const;
}

export function getGetLearnerQueryKey(id: number) {
  return ["learner", id] as const;
}

export function getGetCohortEngagementQueryKey(id: number) {
  return ["cohort-engagement", id] as const;
}

export function useGetDashboardSummary() {
  useStoreVersion();
  return { data: computeDashboardSummary(), isLoading: false };
}

export function useGetLearners() {
  return { data: learners, isLoading: false };
}

export function useGetLearner(id: number, _options?: unknown) {
  const data = useMemo(() => {
    if (!id) return null;
    return learnerDetailMap[id] ?? null;
  }, [id]);
  return { data, isLoading: false };
}

export function useGetModules() {
  return { data: modules, isLoading: false };
}

export function useGetCohorts() {
  return { data: cohorts, isLoading: false };
}

export function useGetCohortEngagement(id: number, _options?: unknown) {
  return { data: getCohortEngagementTrend(id), isLoading: false };
}

export function useGetMentorInsights() {
  useStoreVersion();
  return { data: computeMentorInsights(), isLoading: false };
}

export function useGetCreatorInsights() {
  useStoreVersion();
  return { data: computeCreatorInsights(), isLoading: false };
}

export function useGetOperatorInsights() {
  useStoreVersion();
  return { data: computeOperatorInsights(), isLoading: false };
}

export function useGetActions() {
  useStoreVersion();
  return { data: actionsState, isLoading: false };
}

export function useCompleteAction() {
  return {
    mutate: ({ id }: { id: number }) => {
      const action = actionsState.find((item) => item.id === id);
      if (action) {
        action.completed = true;
        emitChange();
      }
    },
  };
}
