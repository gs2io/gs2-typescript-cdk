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
import { MaintenanceModelOptions } from "./options/MaintenanceModelOptions";

export default class MaintenanceModel {
    private readonly name: string;
    private readonly scheduleEventId: string;
    private readonly metadata: string|null = null;
    private readonly denySecurityPolicyId: string|null = null;
    private readonly allowUserIds: string[]|null = null;

    public constructor(
        name: string,
        scheduleEventId: string,
        options: MaintenanceModelOptions|null = null,
    ) {
        this.name = name;
        this.scheduleEventId = scheduleEventId;
        this.metadata = options?.metadata ?? null;
        this.denySecurityPolicyId = options?.denySecurityPolicyId ?? null;
        this.allowUserIds = options?.allowUserIds ?? null;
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
        if (this.scheduleEventId != null) {
            properties["scheduleEventId"] = this.scheduleEventId;
        }
        if (this.denySecurityPolicyId != null) {
            properties["denySecurityPolicyId"] = this.denySecurityPolicyId;
        }
        if (this.allowUserIds != null) {
            properties["allowUserIds"] = this.allowUserIds;
        }

        return properties;
    }
}
