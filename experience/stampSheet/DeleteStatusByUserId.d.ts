import { ConsumeAction } from "../../core/model";
export default class DeleteStatusByUserId extends ConsumeAction {
    private readonly namespaceName;
    private readonly userId;
    private readonly experienceName;
    private readonly propertyId;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, experienceName: string, propertyId: string, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
