import { useEffect, useState } from "react";
import { getDemoResource } from "../services/api.js";

export function useDemoResource(endpoint) {
  const [state, setState] = useState({ status: "idle", payload: null, error: null });
  useEffect(() => {
    if (!endpoint) return undefined;
    const controller = new AbortController();
    let active = true;
    setState({ status: "loading", payload: null, error: null });
    getDemoResource(endpoint, { signal: controller.signal })
      .then((payload) => { if (active) setState({ status: "success", payload, error: null }); })
      .catch((error) => {
        if (active && error.name !== "AbortError") setState({ status: "error", payload: null, error });
      });
    return () => { active = false; controller.abort(); };
  }, [endpoint]);
  return state;
}