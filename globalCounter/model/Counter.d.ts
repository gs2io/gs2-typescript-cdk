import { CounterOptions } from "./options/CounterOptions";
export default class Counter {
    private readonly counterName;
    private readonly season;
    private readonly value;
    private readonly shardCount;
    private readonly maxShardCount;
    private readonly writeRate;
    private readonly targetId;
    private readonly seenShardValues;
    private readonly aggregatedAt;
    private readonly aggregatingUntil;
    private readonly revision;
    constructor(counterName: string, season: number, value: number, shardCount: number, maxShardCount: number, writeRate: number, options?: CounterOptions | null);
    properties(): {
        [name: string]: any;
    };
}
