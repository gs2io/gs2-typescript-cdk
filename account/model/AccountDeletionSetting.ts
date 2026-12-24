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
import { AccountDeletionSettingOptions } from "./options/AccountDeletionSettingOptions";
import { AccountDeletionSettingLoginDuringGracePeriod } from "./enums/AccountDeletionSettingLoginDuringGracePeriod";
import { AccountDeletionSettingCleanUserDataScope } from "./enums/AccountDeletionSettingCleanUserDataScope";

export default class AccountDeletionSetting {
    private readonly gracePeriodMinutes: number;
    private readonly loginDuringGracePeriod: AccountDeletionSettingLoginDuringGracePeriod;
    private readonly cleanUserDataScope: AccountDeletionSettingCleanUserDataScope;
    private readonly allowImmediateDeletion: boolean|null = null;

    public constructor(
        gracePeriodMinutes: number,
        loginDuringGracePeriod: AccountDeletionSettingLoginDuringGracePeriod,
        cleanUserDataScope: AccountDeletionSettingCleanUserDataScope,
        options: AccountDeletionSettingOptions|null = null,
    ) {
        this.gracePeriodMinutes = gracePeriodMinutes;
        this.loginDuringGracePeriod = loginDuringGracePeriod;
        this.cleanUserDataScope = cleanUserDataScope;
        this.allowImmediateDeletion = options?.allowImmediateDeletion ?? null;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.gracePeriodMinutes != null) {
            properties["gracePeriodMinutes"] = this.gracePeriodMinutes;
        }
        if (this.loginDuringGracePeriod != null) {
            properties["loginDuringGracePeriod"] = this.loginDuringGracePeriod;
        }
        if (this.cleanUserDataScope != null) {
            properties["cleanUserDataScope"] = this.cleanUserDataScope;
        }
        if (this.allowImmediateDeletion != null) {
            properties["allowImmediateDeletion"] = this.allowImmediateDeletion;
        }

        return properties;
    }
}
