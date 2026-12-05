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
class AddExperienceByUserId extends model_1.AcquireAction {
    constructor(namespaceName, experienceName, propertyId, experienceValue = null, truncateExperienceWhenRankUp = null, ignoreBuff = null, timeOffsetToken = null, userId = "#{userId}") {
        super();
        this.experienceValue = null;
        this.truncateExperienceWhenRankUp = null;
        this.ignoreBuff = null;
        this.timeOffsetToken = null;
        this.namespaceName = namespaceName;
        this.experienceName = experienceName;
        this.propertyId = propertyId;
        this.experienceValue = experienceValue !== null && experienceValue !== void 0 ? experienceValue : null;
        this.truncateExperienceWhenRankUp = truncateExperienceWhenRankUp !== null && truncateExperienceWhenRankUp !== void 0 ? truncateExperienceWhenRankUp : null;
        this.ignoreBuff = ignoreBuff !== null && ignoreBuff !== void 0 ? ignoreBuff : null;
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
        if (this.experienceName != null) {
            properties["experienceName"] = this.experienceName;
        }
        if (this.propertyId != null) {
            properties["propertyId"] = this.propertyId;
        }
        if (this.experienceValue != null) {
            properties["experienceValue"] = this.experienceValue;
        }
        if (this.truncateExperienceWhenRankUp != null) {
            properties["truncateExperienceWhenRankUp"] = this.truncateExperienceWhenRankUp;
        }
        if (this.ignoreBuff != null) {
            properties["ignoreBuff"] = this.ignoreBuff;
        }
        if (this.timeOffsetToken != null) {
            properties["timeOffsetToken"] = this.timeOffsetToken;
        }
        return properties;
    }
    action() {
        return "Gs2Experience:AddExperienceByUserId";
    }
}
exports.default = AddExperienceByUserId;
//# sourceMappingURL=AddExperienceByUserId.js.map