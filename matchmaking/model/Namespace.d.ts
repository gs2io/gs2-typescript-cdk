import { CdkResource, Stack } from "../../core/model";
import { GetAttr } from "../../core/func";
import NamespaceRef from "../ref/NamespaceRef";
import RatingModel from "./RatingModel";
import SeasonModel from "./SeasonModel";
import { NamespaceOptions } from "./options/NamespaceOptions";
export default class Namespace extends CdkResource {
    private readonly stack;
    private readonly name;
    private readonly description;
    /** @deprecated */
    private readonly transactionSetting;
    private readonly transactionSettingV2;
    private readonly enableRating;
    private readonly enableDisconnectDetection;
    private readonly disconnectDetectionTimeoutSeconds;
    private readonly createGatheringTriggerType;
    private readonly createGatheringTriggerRealtimeNamespaceId;
    private readonly createGatheringTriggerScriptId;
    private readonly completeMatchmakingTriggerType;
    private readonly completeMatchmakingTriggerRealtimeNamespaceId;
    private readonly completeMatchmakingTriggerScriptId;
    private readonly enableCollaborateSeasonRating;
    private readonly collaborateSeasonRatingNamespaceId;
    private readonly collaborateSeasonRatingTtl;
    private readonly enableCollaborateChat;
    private readonly collaborateChatNamespaceId;
    private readonly changeRatingScript;
    private readonly joinNotification;
    private readonly leaveNotification;
    private readonly completeNotification;
    private readonly changeRatingNotification;
    private readonly logSetting;
    constructor(stack: Stack, name: string, options?: NamespaceOptions | null);
    alternateKeys(): string;
    resourceType(): string;
    properties(): {
        [name: string]: any;
    };
    ref(): NamespaceRef;
    getAttrNamespaceId(): GetAttr;
    masterData(ratingModels: RatingModel[], seasonModels: SeasonModel[]): Namespace;
}
