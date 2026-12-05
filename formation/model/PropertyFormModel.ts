/*
 * Copyright 2016- Game Server Services, Inc. or its affiliates. All Rights
 * Reserved.
 *
 * Licensed under the Apache License, Version 2.0 (the "License").
 * You may not use this file except in compliance with the License.
 * A copy of the License is located at
 *
 *  http://www.apache.org/licenses/LICENSE-2.0
 *
 * or in the "license" file accompanying this file. This file is distributed
 * on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either
 * express or implied. See the License for the specific language governing
 * permissions and limitations under the License.
 */
import SlotModel from "./SlotModel";
import { PropertyFormModelOptions } from "./options/PropertyFormModelOptions";
import { PropertyFormModelEnableUniquePropertyIdIsEnableOptions } from "./options/PropertyFormModelEnableUniquePropertyIdIsEnableOptions";
import { PropertyFormModelEnableUniquePropertyIdIsDisableOptions } from "./options/PropertyFormModelEnableUniquePropertyIdIsDisableOptions";
import { PropertyFormModelEnableUniquePropertyId } from "./enums/PropertyFormModelEnableUniquePropertyId";

export default class PropertyFormModel {
    private readonly name: string;
    private readonly slots: SlotModel[];
    private readonly enableUniquePropertyId: PropertyFormModelEnableUniquePropertyId;
    private readonly metadata: string|null = null;
    private readonly uniquePropertyIdRegex: string|null = null;

    public constructor(
        name: string,
        slots: SlotModel[],
        enableUniquePropertyId: PropertyFormModelEnableUniquePropertyId,
        options: PropertyFormModelOptions|null = null,
    ) {
        this.name = name;
        this.slots = slots;
        this.enableUniquePropertyId = enableUniquePropertyId;
        this.metadata = options?.metadata ?? null;
        this.uniquePropertyIdRegex = options?.uniquePropertyIdRegex ?? null;
    }

    public static enableUniquePropertyIdIsEnable(
        name: string,
        slots: SlotModel[],
        options: PropertyFormModelEnableUniquePropertyIdIsEnableOptions|null = null,
    ): PropertyFormModel {
        return new PropertyFormModel(
            name,
            slots,
            PropertyFormModelEnableUniquePropertyId.ENABLE,
            {
                metadata: options?.metadata,
                uniquePropertyIdRegex: options?.uniquePropertyIdRegex,
            },
        );
    }

    public static enableUniquePropertyIdIsDisable(
        name: string,
        slots: SlotModel[],
        options: PropertyFormModelEnableUniquePropertyIdIsDisableOptions|null = null,
    ): PropertyFormModel {
        return new PropertyFormModel(
            name,
            slots,
            PropertyFormModelEnableUniquePropertyId.DISABLE,
            {
                metadata: options?.metadata,
                uniquePropertyIdRegex: options?.uniquePropertyIdRegex,
            },
        );
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.name != null) {
            properties["name"] = this.name;
        }
        if (this.metadata != null) {
            properties["metadata"] = this.metadata;
        }
        if (this.slots != null) {
            properties["slots"] = this.slots.map(v => v.properties(
                ));
        }
        if (this.enableUniquePropertyId != null) {
            properties["enableUniquePropertyId"] = this.enableUniquePropertyId;
        }
        if (this.uniquePropertyIdRegex != null) {
            properties["uniquePropertyIdRegex"] = this.uniquePropertyIdRegex;
        }

        return properties;
    }
}
