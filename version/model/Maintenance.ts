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
import { MaintenanceOptions } from "./options/MaintenanceOptions";

export default class Maintenance {
    private readonly name: string;
    private readonly stopsAllApis: boolean;
    private readonly metadata: string|null = null;
    private readonly endAt: number|null = null;

    public constructor(
        name: string,
        stopsAllApis: boolean,
        options: MaintenanceOptions|null = null,
    ) {
        this.name = name;
        this.stopsAllApis = stopsAllApis;
        this.metadata = options?.metadata ?? null;
        this.endAt = options?.endAt ?? null;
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
        if (this.stopsAllApis != null) {
            properties["stopsAllApis"] = this.stopsAllApis;
        }
        if (this.endAt != null) {
            properties["endAt"] = this.endAt;
        }

        return properties;
    }
}
