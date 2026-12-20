import { ConsumeAction } from "../../core/model";
export default class DecreaseByUserId extends ConsumeAction {
    private readonly namespaceName;
    private readonly userId;
    private readonly counterName;
    private readonly value;
    private readonly targetId;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, counterName: string, value: number, targetId?: string | null, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
