import { useLocation } from "wouter";

export function useActivePath() {
  const [path] = useLocation();
  return path;
}
