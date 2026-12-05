import SlotModel from "./SlotModel";
import { FormModelOptions } from "./options/FormModelOptions";
import { FormModelEnableUniquePropertyIdIsEnableOptions } from "./options/FormModelEnableUniquePropertyIdIsEnableOptions";
import { FormModelEnableUniquePropertyIdIsDisableOptions } from "./options/FormModelEnableUniquePropertyIdIsDisableOptions";
import { FormModelEnableUniquePropertyId } from "./enums/FormModelEnableUniquePropertyId";
export default class FormModel {
    private readonly name;
    private readonly slots;
    private readonly enableUniquePropertyId;
    private readonly metadata;
    private readonly uniquePropertyIdRegex;
    constructor(name: string, slots: SlotModel[], enableUniquePropertyId: FormModelEnableUniquePropertyId, options?: FormModelOptions | null);
    static enableUniquePropertyIdIsEnable(name: string, slots: SlotModel[], options?: FormModelEnableUniquePropertyIdIsEnableOptions | null): FormModel;
    static enableUniquePropertyIdIsDisable(name: string, slots: SlotModel[], options?: FormModelEnableUniquePropertyIdIsDisableOptions | null): FormModel;
    properties(): {
        [name: string]: any;
    };
}
