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
import { AcquireAction } from "../../core/model";
import { CounterRewardOptions } from "./options/CounterRewardOptions";

export default class CounterReward {
    private readonly threshold: number;
    private readonly minimumContribution: number;
    private readonly acquireActions: AcquireAction[]|null = null;

    public constructor(
        threshold: number,
        minimumContribution: number,
        options: CounterRewardOptions|null = null,
    ) {
        this.threshold = threshold;
        this.minimumContribution = minimumContribution;
        this.acquireActions = options?.acquireActions ?? null;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.threshold != null) {
            properties["threshold"] = this.threshold;
        }
        if (this.acquireActions != null) {
            properties["acquireActions"] = this.acquireActions.map(v => v.properties(
                ));
        }
        if (this.minimumContribution != null) {
            properties["minimumContribution"] = this.minimumContribution;
        }

        return properties;
    }
}
