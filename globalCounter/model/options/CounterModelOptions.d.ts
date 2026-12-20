import CounterReward from "../CounterReward";
export interface CounterModelOptions {
    metadata?: string | null;
    perUserLimit?: number | null;
    scheduleEventId?: string | null;
    rewards?: CounterReward[] | null;
}
