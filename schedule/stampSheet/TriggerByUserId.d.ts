import { AcquireAction } from "../../core/model";
import { TriggerTriggerStrategy } from "./enums/TriggerTriggerStrategy";
export default class TriggerByUserId extends AcquireAction {
    private readonly namespaceName;
    private readonly triggerName;
    private readonly userId;
    private readonly triggerStrategy;
    private readonly ttl;
    private readonly eventId;
    private readonly triggeredAt;
    private readonly expiresAt;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, triggerName: string, triggerStrategy: TriggerTriggerStrategy, ttl?: number | null, eventId?: string | null, triggeredAt?: number | null, expiresAt?: number | null, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
