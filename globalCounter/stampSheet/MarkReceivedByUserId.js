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
class MarkReceivedByUserId extends model_1.ConsumeAction {
    constructor(namespaceName, counterName, threshold, targetId = null, season = null, timeOffsetToken = null, userId = "#{userId}") {
        super();
        this.targetId = null;
        this.season = null;
        this.timeOffsetToken = null;
        this.namespaceName = namespaceName;
        this.counterName = counterName;
        this.threshold = threshold;
        this.targetId = targetId !== null && targetId !== void 0 ? targetId : null;
        this.season = season !== null && season !== void 0 ? season : null;
        this.timeOffsetToken = timeOffsetToken !== null && timeOffsetToken !== void 0 ? timeOffsetToken : null;
        this.userId = userId;
    }
    request() {
        let properties = {};
        if (this.namespaceName != null) {
            properties["namespaceName"] = this.namespaceName;
        }
        if (this.userId != null) {
            properties["userId"] = this.userId;
        }
        if (this.counterName != null) {
            properties["counterName"] = this.counterName;
        }
        if (this.targetId != null) {
            properties["targetId"] = this.targetId;
        }
        if (this.season != null) {
            properties["season"] = this.season;
        }
        if (this.threshold != null) {
            properties["threshold"] = this.threshold;
        }
        if (this.timeOffsetToken != null) {
            properties["timeOffsetToken"] = this.timeOffsetToken;
        }
        return properties;
    }
    action() {
        return "Gs2GlobalCounter:MarkReceivedByUserId";
    }
}
exports.default = MarkReceivedByUserId;
//# sourceMappingURL=MarkReceivedByUserId.js.map