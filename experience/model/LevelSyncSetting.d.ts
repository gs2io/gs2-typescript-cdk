import { LevelSyncSettingOptions } from "./options/LevelSyncSettingOptions";
import { LevelSyncSettingExceedRankCap } from "./enums/LevelSyncSettingExceedRankCap";
export default class LevelSyncSetting {
    private readonly sourceCount;
    private readonly initialCapacity;
    private readonly maxCapacity;
    private readonly exceedRankCap;
    constructor(sourceCount: number, initialCapacity: number, maxCapacity: number, exceedRankCap: LevelSyncSettingExceedRankCap, options?: LevelSyncSettingOptions | null);
    properties(): {
        [name: string]: any;
    };
}
