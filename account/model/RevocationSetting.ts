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
import { RevocationSettingOptions } from "./options/RevocationSettingOptions";

export default class RevocationSetting {
    private readonly revokeOnDeleteTakeOver: boolean;
    private readonly revokeOnDeleteAccount: boolean;

    public constructor(
        revokeOnDeleteTakeOver: boolean,
        revokeOnDeleteAccount: boolean,
        options: RevocationSettingOptions|null = null,
    ) {
        this.revokeOnDeleteTakeOver = revokeOnDeleteTakeOver;
        this.revokeOnDeleteAccount = revokeOnDeleteAccount;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.revokeOnDeleteTakeOver != null) {
            properties["revokeOnDeleteTakeOver"] = this.revokeOnDeleteTakeOver;
        }
        if (this.revokeOnDeleteAccount != null) {
            properties["revokeOnDeleteAccount"] = this.revokeOnDeleteAccount;
        }

        return properties;
    }
}
