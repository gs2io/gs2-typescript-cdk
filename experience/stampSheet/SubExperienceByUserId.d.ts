import { ConsumeAction } from "../../core/model";
export default class SubExperienceByUserId extends ConsumeAction {
    private readonly namespaceName;
    private readonly userId;
    private readonly experienceName;
    private readonly propertyId;
    private readonly experienceValue;
    private readonly ignoreBuff;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, experienceName: string, propertyId: string, experienceValue?: number | null, ignoreBuff?: boolean | null, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
