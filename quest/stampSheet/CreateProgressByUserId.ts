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
import { Config } from "../../core/model";

export default class CreateProgressByUserId extends AcquireAction {
    private readonly namespaceName: string;
    private readonly userId: string;
    private readonly questModelId: string;
    private readonly force: boolean|null = null;
    private readonly config: Config[]|null = null;
    private readonly revertAcquireActions: AcquireAction[]|null = null;
    private readonly timeOffsetToken: string|null = null;


    public constructor(
        namespaceName: string,
        questModelId: string,
        force: boolean|null = null,
        config: Config[]|null = null,
        revertAcquireActions: AcquireAction[]|null = null,
        timeOffsetToken: string|null = null,
        userId: string = "#{userId}",
    ) {
        super();

        this.namespaceName = namespaceName;
        this.questModelId = questModelId;
        this.force = force ?? null;
        this.config = config ?? null;
        this.revertAcquireActions = revertAcquireActions ?? null;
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
        if (this.questModelId != null) {
            properties["questModelId"] = this.questModelId;
        }
        if (this.force != null) {
            properties["force"] = this.force;
        }
        if (this.config != null) {
            properties["config"] = this.config.map(v => v.properties(
                ));
        }
        if (this.revertAcquireActions != null) {
            properties["revertAcquireActions"] = this.revertAcquireActions.map(v => v.properties(
                ));
        }
        if (this.timeOffsetToken != null) {
            properties["timeOffsetToken"] = this.timeOffsetToken;
        }

        return properties;
    }

    public action(): string {
        return "Gs2Quest:CreateProgressByUserId";
    }
}
