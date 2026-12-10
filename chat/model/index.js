"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CurrentMasterData = exports.TransactionSettingV2 = exports.MobileNotificationMessage = exports.TimeSpan = exports.NotificationType = exports.CategoryModelRejectAccessTokenPost = exports.CategoryModel = exports.Namespace = void 0;
const tslib_1 = require("tslib");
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
const Namespace_1 = tslib_1.__importDefault(require("./Namespace"));
exports.Namespace = Namespace_1.default;
const CategoryModel_1 = tslib_1.__importDefault(require("./CategoryModel"));
exports.CategoryModel = CategoryModel_1.default;
const CategoryModelRejectAccessTokenPost_1 = require("./enums/CategoryModelRejectAccessTokenPost");
Object.defineProperty(exports, "CategoryModelRejectAccessTokenPost", { enumerable: true, get: function () { return CategoryModelRejectAccessTokenPost_1.CategoryModelRejectAccessTokenPost; } });
const NotificationType_1 = tslib_1.__importDefault(require("./NotificationType"));
exports.NotificationType = NotificationType_1.default;
const TimeSpan_1 = tslib_1.__importDefault(require("./TimeSpan"));
exports.TimeSpan = TimeSpan_1.default;
const MobileNotificationMessage_1 = tslib_1.__importDefault(require("./MobileNotificationMessage"));
exports.MobileNotificationMessage = MobileNotificationMessage_1.default;
const TransactionSettingV2_1 = tslib_1.__importDefault(require("./TransactionSettingV2"));
exports.TransactionSettingV2 = TransactionSettingV2_1.default;
const CurrentMasterData_1 = tslib_1.__importDefault(require("./CurrentMasterData"));
exports.CurrentMasterData = CurrentMasterData_1.default;
//# sourceMappingURL=index.js.map