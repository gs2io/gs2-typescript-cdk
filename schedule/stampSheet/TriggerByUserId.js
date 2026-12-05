"use strict";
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
Object.defineProperty(exports, "__esModule", { value: true });
const model_1 = require("../../core/model");
class TriggerByUserId extends model_1.AcquireAction {
    constructor(namespaceName, triggerName, triggerStrategy, ttl = null, eventId = null, triggeredAt = null, expiresAt = null, timeOffsetToken = null, userId = "#{userId}") {
        super();
        this.ttl = null;
        this.eventId = null;
        this.triggeredAt = null;
        this.expiresAt = null;
        this.timeOffsetToken = null;
        this.namespaceName = namespaceName;
        this.triggerName = triggerName;
        this.triggerStrategy = triggerStrategy;
        this.ttl = ttl !== null && ttl !== void 0 ? ttl : null;
        this.eventId = eventId !== null && eventId !== void 0 ? eventId : null;
        this.triggeredAt = triggeredAt !== null && triggeredAt !== void 0 ? triggeredAt : null;
        this.expiresAt = expiresAt !== null && expiresAt !== void 0 ? expiresAt : null;
        this.timeOffsetToken = timeOffsetToken !== null && timeOffsetToken !== void 0 ? timeOffsetToken : null;
        this.userId = userId;
    }
    request() {
        let properties = {};
        if (this.namespaceName != null) {
            properties["namespaceName"] = this.namespaceName;
        }
        if (this.triggerName != null) {
            properties["triggerName"] = this.triggerName;
        }
        if (this.userId != null) {
            properties["userId"] = this.userId;
        }
        if (this.triggerStrategy != null) {
            properties["triggerStrategy"] = this.triggerStrategy;
        }
        if (this.ttl != null) {
            properties["ttl"] = this.ttl;
        }
        if (this.eventId != null) {
            properties["eventId"] = this.eventId;
        }
        if (this.triggeredAt != null) {
            properties["triggeredAt"] = this.triggeredAt;
        }
        if (this.expiresAt != null) {
            properties["expiresAt"] = this.expiresAt;
        }
        if (this.timeOffsetToken != null) {
            properties["timeOffsetToken"] = this.timeOffsetToken;
        }
        return properties;
    }
    action() {
        return "Gs2Schedule:TriggerByUserId";
    }
}
exports.default = TriggerByUserId;
//# sourceMappingURL=TriggerByUserId.js.map