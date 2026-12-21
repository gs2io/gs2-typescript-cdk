import { ConsumeAction } from "../../core/model";
export default class MarkSeasonRewardReceivedByUserId extends ConsumeAction {
    private readonly namespaceName;
    private readonly userId;
    private readonly seasonName;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, seasonName: string, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
