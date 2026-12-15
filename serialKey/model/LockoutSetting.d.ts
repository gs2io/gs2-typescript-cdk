import { LockoutSettingOptions } from "./options/LockoutSettingOptions";
export default class LockoutSetting {
    private readonly maxFailedAttempts;
    private readonly countingPeriodMinutes;
    private readonly lockoutMinutes;
    constructor(maxFailedAttempts: number, countingPeriodMinutes: number, lockoutMinutes: number, options?: LockoutSettingOptions | null);
    properties(): {
        [name: string]: any;
    };
}
