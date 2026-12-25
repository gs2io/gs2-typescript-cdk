import { BonusModelOptions } from "./options/BonusModelOptions";
import { BonusModelModeIsScheduleOptions } from "./options/BonusModelModeIsScheduleOptions";
import { BonusModelModeIsStreamingOptions } from "./options/BonusModelModeIsStreamingOptions";
import { BonusModelMissedReceiveReliefIsEnabledOptions } from "./options/BonusModelMissedReceiveReliefIsEnabledOptions";
import { BonusModelMissedReceiveReliefIsDisabledOptions } from "./options/BonusModelMissedReceiveReliefIsDisabledOptions";
import { BonusModelMode } from "./enums/BonusModelMode";
import { BonusModelRepeat } from "./enums/BonusModelRepeat";
import { BonusModelResetOnMissedDay } from "./enums/BonusModelResetOnMissedDay";
import { BonusModelMissedReceiveRelief } from "./enums/BonusModelMissedReceiveRelief";
export default class BonusModel {
    private readonly name;
    private readonly mode;
    private readonly missedReceiveRelief;
    private readonly metadata;
    private readonly periodEventId;
    private readonly resetHour;
    private readonly repeat;
    private readonly resetOnMissedDay;
    private readonly rewards;
    private readonly missedReceiveReliefVerifyActions;
    private readonly missedReceiveReliefConsumeActions;
    constructor(name: string, mode: BonusModelMode, missedReceiveRelief: BonusModelMissedReceiveRelief, options?: BonusModelOptions | null);
    static modeIsSchedule(name: string, missedReceiveRelief: BonusModelMissedReceiveRelief, options?: BonusModelModeIsScheduleOptions | null): BonusModel;
    static modeIsStreaming(name: string, missedReceiveRelief: BonusModelMissedReceiveRelief, repeat: BonusModelRepeat, resetOnMissedDay: BonusModelResetOnMissedDay, options?: BonusModelModeIsStreamingOptions | null): BonusModel;
    static missedReceiveReliefIsEnabled(name: string, mode: BonusModelMode, options?: BonusModelMissedReceiveReliefIsEnabledOptions | null): BonusModel;
    static missedReceiveReliefIsDisabled(name: string, mode: BonusModelMode, options?: BonusModelMissedReceiveReliefIsDisabledOptions | null): BonusModel;
    properties(): {
        [name: string]: any;
    };
}
