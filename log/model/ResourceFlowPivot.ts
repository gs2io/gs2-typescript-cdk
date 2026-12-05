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
import { ResourceFlowPivotOptions } from "./options/ResourceFlowPivotOptions";
import { ResourceFlowPivotPivotType } from "./enums/ResourceFlowPivotPivotType";

export default class ResourceFlowPivot {
    private readonly pivotType: ResourceFlowPivotPivotType;
    private readonly key: string;
    private readonly units: number;

    public constructor(
        pivotType: ResourceFlowPivotPivotType,
        key: string,
        units: number,
        options: ResourceFlowPivotOptions|null = null,
    ) {
        this.pivotType = pivotType;
        this.key = key;
        this.units = units;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.pivotType != null) {
            properties["pivotType"] = this.pivotType;
        }
        if (this.key != null) {
            properties["key"] = this.key;
        }
        if (this.units != null) {
            properties["units"] = this.units;
        }

        return properties;
    }
}
