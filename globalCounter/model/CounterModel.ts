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
import CounterReward from "./CounterReward";
import { CounterModelOptions } from "./options/CounterModelOptions";

export default class CounterModel {
    private readonly name: string;
    private readonly minimumShardCount: number;
    private readonly metadata: string|null = null;
    private readonly perUserLimit: number|null = null;
    private readonly scheduleEventId: string|null = null;
    private readonly rewards: CounterReward[]|null = null;

    public constructor(
        name: string,
        minimumShardCount: number,
        options: CounterModelOptions|null = null,
    ) {
        this.name = name;
        this.minimumShardCount = minimumShardCount;
        this.metadata = options?.metadata ?? null;
        this.perUserLimit = options?.perUserLimit ?? null;
        this.scheduleEventId = options?.scheduleEventId ?? null;
        this.rewards = options?.rewards ?? null;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.name != null) {
            properties["name"] = this.name;
        }
        if (this.metadata != null) {
            properties["metadata"] = this.metadata;
        }
        if (this.perUserLimit != null) {
            properties["perUserLimit"] = this.perUserLimit;
        }
        if (this.scheduleEventId != null) {
            properties["scheduleEventId"] = this.scheduleEventId;
        }
        if (this.minimumShardCount != null) {
            properties["minimumShardCount"] = this.minimumShardCount;
        }
        if (this.rewards != null) {
            properties["rewards"] = this.rewards.map(v => v.properties(
                ));
        }

        return properties;
    }
}
