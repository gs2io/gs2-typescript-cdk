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
class MarkReleaseByUserId extends model_1.AcquireAction {
    constructor(namespaceName, propertyId, nodeModelNames, revertAcquireActions = null, timeOffsetToken = null, userId = "#{userId}") {
        super();
        this.revertAcquireActions = null;
        this.timeOffsetToken = null;
        this.namespaceName = namespaceName;
        this.propertyId = propertyId;
        this.nodeModelNames = nodeModelNames;
        this.revertAcquireActions = revertAcquireActions !== null && revertAcquireActions !== void 0 ? revertAcquireActions : null;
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
        if (this.propertyId != null) {
            properties["propertyId"] = this.propertyId;
        }
        if (this.nodeModelNames != null) {
            properties["nodeModelNames"] = this.nodeModelNames;
        }
        if (this.revertAcquireActions != null) {
            properties["revertAcquireActions"] = this.revertAcquireActions.map(v => v.properties());
        }
        if (this.timeOffsetToken != null) {
            properties["timeOffsetToken"] = this.timeOffsetToken;
        }
        return properties;
    }
    action() {
        return "Gs2SkillTree:MarkReleaseByUserId";
    }
}
exports.default = MarkReleaseByUserId;
//# sourceMappingURL=MarkReleaseByUserId.js.map