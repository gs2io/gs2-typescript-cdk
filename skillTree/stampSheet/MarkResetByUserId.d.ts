import { ConsumeAction } from "../../core/model";
export default class MarkResetByUserId extends ConsumeAction {
    private readonly namespaceName;
    private readonly userId;
    private readonly propertyId;
    private readonly expectedRevision;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, propertyId: string, expectedRevision?: number | null, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
