import { RateModelOptions } from "./options/RateModelOptions";
import { RateModelTimingTypeIsImmediateOptions } from "./options/RateModelTimingTypeIsImmediateOptions";
import { RateModelTimingTypeIsAwaitOptions } from "./options/RateModelTimingTypeIsAwaitOptions";
import { RateModelCancelModeIsDisabledOptions } from "./options/RateModelCancelModeIsDisabledOptions";
import { RateModelCancelModeIsFixedOptions } from "./options/RateModelCancelModeIsFixedOptions";
import { RateModelCancelModeIsRevertOptions } from "./options/RateModelCancelModeIsRevertOptions";
import { RateModelTimingType } from "./enums/RateModelTimingType";
import { RateModelCancelMode } from "./enums/RateModelCancelMode";
export default class RateModel {
    private readonly name;
    private readonly timingType;
    private readonly metadata;
    private readonly verifyActions;
    private readonly consumeActions;
    private readonly lockTime;
    private readonly acquireActions;
    private readonly cancelMode;
    private readonly cancelAcquireActions;
    constructor(name: string, timingType: RateModelTimingType, options?: RateModelOptions | null);
    static timingTypeIsImmediate(name: string, options?: RateModelTimingTypeIsImmediateOptions | null): RateModel;
    static timingTypeIsAwait(name: string, lockTime: number, cancelMode: RateModelCancelMode, options?: RateModelTimingTypeIsAwaitOptions | null): RateModel;
    static cancelModeIsDisabled(name: string, timingType: RateModelTimingType, options?: RateModelCancelModeIsDisabledOptions | null): RateModel;
    static cancelModeIsFixed(name: string, timingType: RateModelTimingType, options?: RateModelCancelModeIsFixedOptions | null): RateModel;
    static cancelModeIsRevert(name: string, timingType: RateModelTimingType, options?: RateModelCancelModeIsRevertOptions | null): RateModel;
    properties(): {
        [name: string]: any;
    };
}
