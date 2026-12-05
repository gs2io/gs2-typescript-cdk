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

import {AcquireAction, ConsumeAction, VerifyAction} from "../../core/model";

export default class AddExperienceByUserId extends AcquireAction {
    private readonly namespaceName: string;
    private readonly userId: string;
    private readonly experienceName: string;
    private readonly propertyId: string;
    private readonly experienceValue: number|null = null;
    private readonly truncateExperienceWhenRankUp: boolean|null = null;
    private readonly ignoreBuff: boolean|null = null;
    private readonly timeOffsetToken: string|null = null;


    public constructor(
        namespaceName: string,
        experienceName: string,
        propertyId: string,
        experienceValue: number|null = null,
        truncateExperienceWhenRankUp: boolean|null = null,
        ignoreBuff: boolean|null = null,
        timeOffsetToken: string|null = null,
        userId: string = "#{userId}",
    ) {
        super();

        this.namespaceName = namespaceName;
        this.experienceName = experienceName;
        this.propertyId = propertyId;
        this.experienceValue = experienceValue ?? null;
        this.truncateExperienceWhenRankUp = truncateExperienceWhenRankUp ?? null;
        this.ignoreBuff = ignoreBuff ?? null;
        this.timeOffsetToken = timeOffsetToken ?? null;
        this.userId = userId;
    }

    public request(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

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

    public action(): string {
        return "Gs2Experience:AddExperienceByUserId";
    }
}
