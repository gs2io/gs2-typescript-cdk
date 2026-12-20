import { ConsumeAction } from "../../core/model";
export default class MarkReceivedByUserId extends ConsumeAction {
    private readonly namespaceName;
    private readonly userId;
    private readonly counterName;
    private readonly threshold;
    private readonly targetId;
    private readonly season;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, counterName: string, threshold: number, targetId?: string | null, season?: number | null, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
