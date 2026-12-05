import Contents from "./Contents";
import { QuestModelOptions } from "./options/QuestModelOptions";
import { QuestModelFailedAcquireActionsModeIsFixedOptions } from "./options/QuestModelFailedAcquireActionsModeIsFixedOptions";
import { QuestModelFailedAcquireActionsModeIsRevertOptions } from "./options/QuestModelFailedAcquireActionsModeIsRevertOptions";
import { QuestModelFailedAcquireActionsMode } from "./enums/QuestModelFailedAcquireActionsMode";
export default class QuestModel {
    private readonly name;
    private readonly contents;
    private readonly failedAcquireActionsMode;
    private readonly metadata;
    private readonly challengePeriodEventId;
    private readonly firstCompleteAcquireActions;
    private readonly verifyActions;
    private readonly consumeActions;
    private readonly failedAcquireActions;
    private readonly premiseQuestNames;
    constructor(name: string, contents: Contents[], failedAcquireActionsMode: QuestModelFailedAcquireActionsMode, options?: QuestModelOptions | null);
    static failedAcquireActionsModeIsFixed(name: string, contents: Contents[], options?: QuestModelFailedAcquireActionsModeIsFixedOptions | null): QuestModel;
    static failedAcquireActionsModeIsRevert(name: string, contents: Contents[], options?: QuestModelFailedAcquireActionsModeIsRevertOptions | null): QuestModel;
    properties(): {
        [name: string]: any;
    };
}
