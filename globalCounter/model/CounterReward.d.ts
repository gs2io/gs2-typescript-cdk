import { CounterRewardOptions } from "./options/CounterRewardOptions";
export default class CounterReward {
    private readonly threshold;
    private readonly minimumContribution;
    private readonly acquireActions;
    constructor(threshold: number, minimumContribution: number, options?: CounterRewardOptions | null);
    properties(): {
        [name: string]: any;
    };
}
