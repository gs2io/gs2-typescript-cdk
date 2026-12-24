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
import { RankingResetOptions } from "./options/RankingResetOptions";
import { RankingResetRankingType } from "./enums/RankingResetRankingType";

export default class RankingReset {
    private readonly rankingType: RankingResetRankingType;
    private readonly rankingName: string;
    private readonly season: number;
    private readonly resetAt: number;
    private readonly generation: number;
    private readonly cleanedGeneration: number;

    public constructor(
        rankingType: RankingResetRankingType,
        rankingName: string,
        season: number,
        resetAt: number,
        generation: number,
        cleanedGeneration: number,
        options: RankingResetOptions|null = null,
    ) {
        this.rankingType = rankingType;
        this.rankingName = rankingName;
        this.season = season;
        this.resetAt = resetAt;
        this.generation = generation;
        this.cleanedGeneration = cleanedGeneration;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.rankingType != null) {
            properties["rankingType"] = this.rankingType;
        }
        if (this.rankingName != null) {
            properties["rankingName"] = this.rankingName;
        }
        if (this.season != null) {
            properties["season"] = this.season;
        }
        if (this.resetAt != null) {
            properties["resetAt"] = this.resetAt;
        }
        if (this.generation != null) {
            properties["generation"] = this.generation;
        }
        if (this.cleanedGeneration != null) {
            properties["cleanedGeneration"] = this.cleanedGeneration;
        }

        return properties;
    }
}
