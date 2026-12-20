import { ConsumeAction } from "../../core/model";
export default class DeleteStatusByUserId extends ConsumeAction {
    private readonly namespaceName;
    private readonly userId;
    private readonly statusName;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, statusName: string, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
