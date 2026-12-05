import { AcquireAction } from "../../core/model";
export default class DeleteGlobalRankingReceivedRewardByUserId extends AcquireAction {
    private readonly namespaceName;
    private readonly rankingName;
    private readonly userId;
    private readonly season;
    private readonly timeOffsetToken;
    constructor(namespaceName: string, rankingName: string, season: number, timeOffsetToken?: string | null, userId?: string);
    request(): {
        [name: string]: any;
    };
    action(): string;
}
