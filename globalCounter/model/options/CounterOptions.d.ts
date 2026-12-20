export interface CounterOptions {
    targetId?: string | null;
    seenShardValues?: number[] | null;
    aggregatedAt?: number | null;
    aggregatingUntil?: number | null;
    revision?: number | null;
}
