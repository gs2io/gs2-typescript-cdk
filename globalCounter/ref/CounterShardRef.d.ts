export default class CounterShardRef {
    private readonly namespaceName;
    private readonly counterName;
    private readonly targetId;
    private readonly season;
    private readonly generation;
    private readonly shardIndex;
    constructor(namespaceName: string, counterName: string, targetId: string, season: number, generation: number, shardIndex: number);
    grn(): string;
}
