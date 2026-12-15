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
const tslib_1 = require("tslib");
const func_1 = require("../../core/func");
const ExperienceModelRef_1 = tslib_1.__importDefault(require("./ExperienceModelRef"));
const AddExperienceByUserId_1 = tslib_1.__importDefault(require("../stampSheet/AddExperienceByUserId"));
const SetExperienceByUserId_1 = tslib_1.__importDefault(require("../stampSheet/SetExperienceByUserId"));
const AddRankCapByUserId_1 = tslib_1.__importDefault(require("../stampSheet/AddRankCapByUserId"));
const SetRankCapByUserId_1 = tslib_1.__importDefault(require("../stampSheet/SetRankCapByUserId"));
const MultiplyAcquireActionsByUserId_1 = tslib_1.__importDefault(require("../stampSheet/MultiplyAcquireActionsByUserId"));
const AddLevelSyncCapacityByUserId_1 = tslib_1.__importDefault(require("../stampSheet/AddLevelSyncCapacityByUserId"));
const SetLevelSyncCapacityByUserId_1 = tslib_1.__importDefault(require("../stampSheet/SetLevelSyncCapacityByUserId"));
const SubExperienceByUserId_1 = tslib_1.__importDefault(require("../stampSheet/SubExperienceByUserId"));
const SubRankCapByUserId_1 = tslib_1.__importDefault(require("../stampSheet/SubRankCapByUserId"));
const DeleteStatusByUserId_1 = tslib_1.__importDefault(require("../stampSheet/DeleteStatusByUserId"));
const SubLevelSyncCapacityByUserId_1 = tslib_1.__importDefault(require("../stampSheet/SubLevelSyncCapacityByUserId"));
const VerifyRankByUserId_1 = tslib_1.__importDefault(require("../stampSheet/VerifyRankByUserId"));
const VerifyRankCapByUserId_1 = tslib_1.__importDefault(require("../stampSheet/VerifyRankCapByUserId"));
class NamespaceRef {
    constructor(namespaceName) {
        this.namespaceName = namespaceName;
    }
    experienceModel(experienceName) {
        return new ExperienceModelRef_1.default(this.namespaceName, experienceName);
    }
    addExperience(experienceName, propertyId, experienceValue = null, truncateExperienceWhenRankUp = null, ignoreBuff = null, userId = "#{userId}") {
        return new AddExperienceByUserId_1.default(this.namespaceName, experienceName, propertyId, experienceValue, truncateExperienceWhenRankUp, ignoreBuff, userId);
    }
    setExperience(experienceName, propertyId, experienceValue = null, userId = "#{userId}") {
        return new SetExperienceByUserId_1.default(this.namespaceName, experienceName, propertyId, experienceValue, userId);
    }
    addRankCap(experienceName, propertyId, rankCapValue, userId = "#{userId}") {
        return new AddRankCapByUserId_1.default(this.namespaceName, experienceName, propertyId, rankCapValue, userId);
    }
    setRankCap(experienceName, propertyId, rankCapValue, userId = "#{userId}") {
        return new SetRankCapByUserId_1.default(this.namespaceName, experienceName, propertyId, rankCapValue, userId);
    }
    multiplyAcquireActions(experienceName, propertyId, rateName, acquireActions = null, baseRate = null, useEffectiveRank = null, userId = "#{userId}") {
        return new MultiplyAcquireActionsByUserId_1.default(this.namespaceName, experienceName, propertyId, rateName, acquireActions, baseRate, useEffectiveRank, userId);
    }
    addLevelSyncCapacity(experienceName, capacity, userId = "#{userId}") {
        return new AddLevelSyncCapacityByUserId_1.default(this.namespaceName, experienceName, capacity, userId);
    }
    setLevelSyncCapacity(experienceName, capacity, userId = "#{userId}") {
        return new SetLevelSyncCapacityByUserId_1.default(this.namespaceName, experienceName, capacity, userId);
    }
    subExperience(experienceName, propertyId, experienceValue = null, ignoreBuff = null, userId = "#{userId}") {
        return new SubExperienceByUserId_1.default(this.namespaceName, experienceName, propertyId, experienceValue, ignoreBuff, userId);
    }
    subRankCap(experienceName, propertyId, rankCapValue, userId = "#{userId}") {
        return new SubRankCapByUserId_1.default(this.namespaceName, experienceName, propertyId, rankCapValue, userId);
    }
    deleteStatus(experienceName, propertyId, userId = "#{userId}") {
        return new DeleteStatusByUserId_1.default(this.namespaceName, experienceName, propertyId, userId);
    }
    subLevelSyncCapacity(experienceName, capacity, userId = "#{userId}") {
        return new SubLevelSyncCapacityByUserId_1.default(this.namespaceName, experienceName, capacity, userId);
    }
    verifyRank(experienceName, verifyType, propertyId, rankValue = null, multiplyValueSpecifyingQuantity = null, useEffectiveRank = null, userId = "#{userId}") {
        return new VerifyRankByUserId_1.default(this.namespaceName, experienceName, verifyType, propertyId, rankValue, multiplyValueSpecifyingQuantity, useEffectiveRank, userId);
    }
    verifyRankCap(experienceName, verifyType, propertyId, rankCapValue, multiplyValueSpecifyingQuantity = null, userId = "#{userId}") {
        return new VerifyRankCapByUserId_1.default(this.namespaceName, experienceName, verifyType, propertyId, rankCapValue, multiplyValueSpecifyingQuantity, userId);
    }
    grn() {
        return new func_1.Join(":", [
            "grn",
            "gs2",
            func_1.GetAttr.region().str(),
            func_1.GetAttr.ownerId().str(),
            "experience",
            this.namespaceName,
        ]).str();
    }
}
exports.default = NamespaceRef;
//# sourceMappingURL=NamespaceRef.js.map