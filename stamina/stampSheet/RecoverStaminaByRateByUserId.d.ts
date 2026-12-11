import { AcquireAction } from "../../core/model";
export default class RecoverStaminaByRateByUserId extends AcquireAction {
    private readonly namespaceName;
    private readonly staminaName;
    private readonly userId;
    private readonly recoverRate;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, staminaName: string, recoverRate: number, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
