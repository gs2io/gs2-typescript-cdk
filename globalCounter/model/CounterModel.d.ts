import { CounterModelOptions } from "./options/CounterModelOptions";
export default class CounterModel {
    private readonly name;
    private readonly minimumShardCount;
    private readonly metadata;
    private readonly perUserLimit;
    private readonly scheduleEventId;
    private readonly rewards;
    constructor(name: string, minimumShardCount: number, options?: CounterModelOptions | null);
    properties(): {
        [name: string]: any;
    };
}
