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
import { CounterOptions } from "./options/CounterOptions";

export default class Counter {
    private readonly counterName: string;
    private readonly season: number;
    private readonly value: number;
    private readonly shardCount: number;
    private readonly maxShardCount: number;
    private readonly writeRate: number;
    private readonly targetId: string|null = null;
    private readonly seenShardValues: number[]|null = null;
    private readonly aggregatedAt: number|null = null;
    private readonly aggregatingUntil: number|null = null;
    private readonly revision: number|null = null;

    public constructor(
        counterName: string,
        season: number,
        value: number,
        shardCount: number,
        maxShardCount: number,
        writeRate: number,
        options: CounterOptions|null = null,
    ) {
        this.counterName = counterName;
        this.season = season;
        this.value = value;
        this.shardCount = shardCount;
        this.maxShardCount = maxShardCount;
        this.writeRate = writeRate;
        this.targetId = options?.targetId ?? null;
        this.seenShardValues = options?.seenShardValues ?? null;
        this.aggregatedAt = options?.aggregatedAt ?? null;
        this.aggregatingUntil = options?.aggregatingUntil ?? null;
        this.revision = options?.revision ?? null;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.counterName != null) {
            properties["counterName"] = this.counterName;
        }
        if (this.targetId != null) {
            properties["targetId"] = this.targetId;
        }
        if (this.season != null) {
            properties["season"] = this.season;
        }
        if (this.value != null) {
            properties["value"] = this.value;
        }
        if (this.shardCount != null) {
            properties["shardCount"] = this.shardCount;
        }
        if (this.maxShardCount != null) {
            properties["maxShardCount"] = this.maxShardCount;
        }
        if (this.seenShardValues != null) {
            properties["seenShardValues"] = this.seenShardValues;
        }
        if (this.writeRate != null) {
            properties["writeRate"] = this.writeRate;
        }
        if (this.aggregatedAt != null) {
            properties["aggregatedAt"] = this.aggregatedAt;
        }
        if (this.aggregatingUntil != null) {
            properties["aggregatingUntil"] = this.aggregatingUntil;
        }

        return properties;
    }
}
