import LevelSyncSetting from "../LevelSyncSetting";
import AcquireActionRate from "../AcquireActionRate";
export interface ExperienceModelOptions {
    metadata?: string | null;
    levelSync?: LevelSyncSetting | null;
    acquireActionRates?: AcquireActionRate[] | null;
}
