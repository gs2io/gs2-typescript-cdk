import { ConsumeAction } from "../../core/model";
export default class CountUpByUserId extends ConsumeAction {
    private readonly namespaceName;
    private readonly userId;
    private readonly counterName;
    private readonly targetId;
    private readonly countUpValue;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, counterName: string, targetId?: string | null, countUpValue?: number | null, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
