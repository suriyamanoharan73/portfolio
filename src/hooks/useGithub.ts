import { useState, useEffect } from 'react';
import type { GithubProfile, GithubContributions, GithubRepository, GithubActivity } from '../types/github';
import { fetchProfile, fetchContributions, fetchRepositories, fetchActivity } from '../services/github';

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

function settled<T>(
  setter: React.Dispatch<React.SetStateAction<AsyncState<T>>>,
  cancelled: { v: boolean },
) {
  return {
    ok(data: T) { if (!cancelled.v) setter({ data, loading: false, error: null }); },
    err(e: unknown) {
      if (!cancelled.v) setter({
        data: null,
        loading: false,
        error: e instanceof Error ? e.message : 'Failed to load',
      });
    },
  };
}

export function useGithubProfile(): AsyncState<GithubProfile> {
  const [state, setState] = useState<AsyncState<GithubProfile>>({ data: null, loading: true, error: null });

  useEffect(() => {
    const c = { v: false };
    const { ok, err } = settled(setState, c);
    fetchProfile().then(ok).catch(err);
    return () => { c.v = true; };
  }, []);

  return state;
}

export function useGithubContributions(year: number): AsyncState<GithubContributions> {
  const [state, setState] = useState<AsyncState<GithubContributions>>({ data: null, loading: true, error: null });

  useEffect(() => {
    const c = { v: false };
    const { ok, err } = settled(setState, c);
    fetchContributions(year).then(ok).catch(err);
    return () => { c.v = true; };
  }, [year]);

  return state;
}

export function useGithubRepositories(): AsyncState<GithubRepository[]> {
  const [state, setState] = useState<AsyncState<GithubRepository[]>>({ data: null, loading: true, error: null });

  useEffect(() => {
    const c = { v: false };
    const { ok, err } = settled(setState, c);
    fetchRepositories().then(ok).catch(err);
    return () => { c.v = true; };
  }, []);

  return state;
}

export function useGithubActivity(): AsyncState<GithubActivity> {
  const [state, setState] = useState<AsyncState<GithubActivity>>({ data: null, loading: true, error: null });

  useEffect(() => {
    const c = { v: false };
    const { ok, err } = settled(setState, c);
    fetchActivity().then(ok).catch(err);
    return () => { c.v = true; };
  }, []);

  return state;
}
