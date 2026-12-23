import { ConsumeAction } from "../../core/model";
export default class DeleteProgressByUserId extends ConsumeAction {
    private readonly namespaceName;
    private readonly userId;
    private readonly transactionId;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, transactionId?: string | null, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
