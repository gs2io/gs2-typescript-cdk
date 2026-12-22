import CampaignModelRef from "./CampaignModelRef";
import RevertUseByUserId from "../stampSheet/RevertUseByUserId";
import IssueOnce from "../stampSheet/IssueOnce";
import AcquireCampaignRewardByUserId from "../stampSheet/AcquireCampaignRewardByUserId";
import UseByUserId from "../stampSheet/UseByUserId";
import VerifyCodeByUserId from "../stampSheet/VerifyCodeByUserId";
import { SerialKeyVerifyType } from "../stampSheet/enums/SerialKeyVerifyType";
export default class NamespaceRef {
    private readonly namespaceName;
    constructor(namespaceName: string);
    campaignModel(campaignModelName: string): CampaignModelRef;
    revertUse(code: string, userId?: string): RevertUseByUserId;
    issueOnce(campaignModelName: string, metadata?: string | null): IssueOnce;
    acquireCampaignReward(code: string, userId?: string): AcquireCampaignRewardByUserId;
    use(code: string, userId?: string): UseByUserId;
    verifyCode(code: string, verifyType: SerialKeyVerifyType, campaignModelName?: string | null, userId?: string): VerifyCodeByUserId;
    grn(): string;
}
