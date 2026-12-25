import Reward from "../Reward";
import { VerifyAction } from "../../../core/model";
import { ConsumeAction } from "../../../core/model";
import { BonusModelRepeat } from "../enums/BonusModelRepeat";
import { BonusModelResetOnMissedDay } from "../enums/BonusModelResetOnMissedDay";
export interface BonusModelOptions {
    metadata?: string | null;
    periodEventId?: string | null;
    resetHour?: number | null;
    repeat?: BonusModelRepeat | null;
    resetOnMissedDay?: BonusModelResetOnMissedDay | null;
    rewards?: Reward[] | null;
    missedReceiveReliefVerifyActions?: VerifyAction[] | null;
    missedReceiveReliefConsumeActions?: ConsumeAction[] | null;
}
