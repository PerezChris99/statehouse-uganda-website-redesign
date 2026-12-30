import { describe, expect, it, vi, afterEach } from "vitest";
import { getDemoResource } from "../src/services/api.js";

afterEach(() => vi.unstubAllGlobals());

describe("mock API adapter", () => {
  it("requires source and demo provenance before returning data", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({isDemo:true,source:"Demo",lastUpdated:"2026-12-30",data:{items:[]}})
    }));
    const payload = await getDemoResource("/api/v1/posts");
    expect(payload.isDemo).toBe(true);
    expect(fetch).toHaveBeenCalledWith("/api/v1/posts", expect.objectContaining({credentials:"omit",cache:"no-store"}));
  });

  it("rejects a payload without the demonstration marker", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({data:{items:[]}})
    }));
    await expect(getDemoResource("/api/v1/posts")).rejects.toThrow(/missing required demonstration provenance/i);
  });

  it("preserves API error messages for 404 records", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok:false,
      status:404,
      json:async()=>({isDemo:true,source:"Demo",lastUpdated:"2026-12-30",error:{message:"record unavailable"}})
    }));
    await expect(getDemoResource("/api/v1/posts/unknown")).rejects.toThrow("record unavailable");
  });
});
