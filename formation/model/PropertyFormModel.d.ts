import SlotModel from "./SlotModel";
import { PropertyFormModelOptions } from "./options/PropertyFormModelOptions";
import { PropertyFormModelEnableUniquePropertyIdIsEnableOptions } from "./options/PropertyFormModelEnableUniquePropertyIdIsEnableOptions";
import { PropertyFormModelEnableUniquePropertyIdIsDisableOptions } from "./options/PropertyFormModelEnableUniquePropertyIdIsDisableOptions";
import { PropertyFormModelEnableUniquePropertyId } from "./enums/PropertyFormModelEnableUniquePropertyId";
export default class PropertyFormModel {
    private readonly name;
    private readonly slots;
    private readonly enableUniquePropertyId;
    private readonly metadata;
    private readonly uniquePropertyIdRegex;
    constructor(name: string, slots: SlotModel[], enableUniquePropertyId: PropertyFormModelEnableUniquePropertyId, options?: PropertyFormModelOptions | null);
    static enableUniquePropertyIdIsEnable(name: string, slots: SlotModel[], options?: PropertyFormModelEnableUniquePropertyIdIsEnableOptions | null): PropertyFormModel;
    static enableUniquePropertyIdIsDisable(name: string, slots: SlotModel[], options?: PropertyFormModelEnableUniquePropertyIdIsDisableOptions | null): PropertyFormModel;
    properties(): {
        [name: string]: any;
    };
}
