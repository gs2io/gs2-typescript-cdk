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
import { RevocationResultOptions } from "./options/RevocationResultOptions";
import { RevocationResultTrigger } from "./enums/RevocationResultTrigger";
import { RevocationResultStatus } from "./enums/RevocationResultStatus";

export default class RevocationResult {
    private readonly scheduleKey: string;
    private readonly userId: string;
    private readonly type: number;
    private readonly trigger: RevocationResultTrigger;
    private readonly status: RevocationResultStatus;
    private readonly attempts: number;
    private readonly requestedAt: number;
    private readonly reason: string|null = null;
    private readonly revision: number|null = null;

    public constructor(
        scheduleKey: string,
        userId: string,
        type: number,
        trigger: RevocationResultTrigger,
        status: RevocationResultStatus,
        attempts: number,
        requestedAt: number,
        options: RevocationResultOptions|null = null,
    ) {
        this.scheduleKey = scheduleKey;
        this.userId = userId;
        this.type = type;
        this.trigger = trigger;
        this.status = status;
        this.attempts = attempts;
        this.requestedAt = requestedAt;
        this.reason = options?.reason ?? null;
        this.revision = options?.revision ?? null;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.scheduleKey != null) {
            properties["scheduleKey"] = this.scheduleKey;
        }
        if (this.userId != null) {
            properties["userId"] = this.userId;
        }
        if (this.type != null) {
            properties["type"] = this.type;
        }
        if (this.trigger != null) {
            properties["trigger"] = this.trigger;
        }
        if (this.status != null) {
            properties["status"] = this.status;
        }
        if (this.reason != null) {
            properties["reason"] = this.reason;
        }
        if (this.attempts != null) {
            properties["attempts"] = this.attempts;
        }
        if (this.requestedAt != null) {
            properties["requestedAt"] = this.requestedAt;
        }

        return properties;
    }
}
