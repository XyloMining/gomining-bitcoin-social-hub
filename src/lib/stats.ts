export type PlatformStats = {
  platform: string;
  handle?: string;
  followers: number | null;
  views: number | null;
  /** null where the platform does not give a public total. */
  likes: number | null;
  videos: number | null;
  /** X and Reddit only: posts on the account (manual count, no public API). */
  posts?: number | null;
  /** X only: accounts followed. */
  following?: number | null;
  /** Reddit only: account karma. Shown in its own section, never added into the likes total. */
  karma?: number | null;
  postKarma?: number | null;
  commentKarma?: number | null;
  /** Reddit only: posts + comments. */
  contributions?: number | null; comments?: number | null; postScore?: number | null; commentsReceived?: number | null; reposts?: number | null;
};

export type StatsFile = {
  updated: string;
  /** Date the manual X/Reddit counts were taken, when present. */
  manualAsOf?: string | null;
  platforms: PlatformStats[];
};

const num = (v: unknown) => v === null || v === undefined || (typeof v === "number" && Number.isFinite(v) && v >= 0);

/** Accepts the current `updated` field and the older `updatedAt` spelling, normalising to `updated`. */
export function isStatsFile(d: unknown): d is StatsFile {
  const f = d as StatsFile & { updatedAt?: unknown };
  if (!f || typeof f !== "object") return false;
  if (typeof f.updated !== "string" && typeof f.updatedAt === "string") f.updated = f.updatedAt;
  return (
    typeof f.updated === "string" &&
    Array.isArray(f.platforms) &&
    f.platforms.length > 0 &&
    f.platforms.every(
      (p) =>
        typeof p?.platform === "string" &&
        num(p.followers) && num(p.views) && num(p.likes) && num(p.videos) &&
        num(p.posts) && num(p.following) && num(p.karma) &&
        num(p.postKarma) && num(p.commentKarma) && num(p.contributions) && num(p.comments) && num(p.postScore) && num(p.commentsReceived) && num(p.reposts),
    )
  );
}

/** Sum of a field across platforms, ignoring platforms that have no figure. Null when none has one. */
export function total(platforms: PlatformStats[], key: "followers" | "views" | "likes"): number | null {
  const vals = platforms.map((p) => p[key]).filter((v): v is number => v != null);
  return vals.length ? vals.reduce((a, b) => a + b, 0) : null;
}

/** Locale-formatted count, or "n/a" when the platform does not publish it. */
export const fmtCount = (v: number | null | undefined) => (v == null ? "n/a" : v.toLocaleString("en-AU"));
