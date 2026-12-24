import { RevocationResultOptions } from "./options/RevocationResultOptions";
import { RevocationResultTrigger } from "./enums/RevocationResultTrigger";
import { RevocationResultStatus } from "./enums/RevocationResultStatus";
export default class RevocationResult {
    private readonly scheduleKey;
    private readonly userId;
    private readonly type;
    private readonly trigger;
    private readonly status;
    private readonly attempts;
    private readonly requestedAt;
    private readonly reason;
    private readonly revision;
    constructor(scheduleKey: string, userId: string, type: number, trigger: RevocationResultTrigger, status: RevocationResultStatus, attempts: number, requestedAt: number, options?: RevocationResultOptions | null);
    properties(): {
        [name: string]: any;
    };
}
