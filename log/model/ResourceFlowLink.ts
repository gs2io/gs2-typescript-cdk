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
import { ResourceFlowLinkOptions } from "./options/ResourceFlowLinkOptions";

export default class ResourceFlowLink {
    private readonly source: number;
    private readonly target: number;
    private readonly value: number;
    private readonly units: number;
    private readonly amount: number|null = null;

    public constructor(
        source: number,
        target: number,
        value: number,
        units: number,
        options: ResourceFlowLinkOptions|null = null,
    ) {
        this.source = source;
        this.target = target;
        this.value = value;
        this.units = units;
        this.amount = options?.amount ?? null;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.source != null) {
            properties["source"] = this.source;
        }
        if (this.target != null) {
            properties["target"] = this.target;
        }
        if (this.value != null) {
            properties["value"] = this.value;
        }
        if (this.units != null) {
            properties["units"] = this.units;
        }
        if (this.amount != null) {
            properties["amount"] = this.amount;
        }

        return properties;
    }
}
