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
import { LevelSyncSettingOptions } from "./options/LevelSyncSettingOptions";
import { LevelSyncSettingExceedRankCap } from "./enums/LevelSyncSettingExceedRankCap";

export default class LevelSyncSetting {
    private readonly sourceCount: number;
    private readonly initialCapacity: number;
    private readonly maxCapacity: number;
    private readonly exceedRankCap: LevelSyncSettingExceedRankCap;

    public constructor(
        sourceCount: number,
        initialCapacity: number,
        maxCapacity: number,
        exceedRankCap: LevelSyncSettingExceedRankCap,
        options: LevelSyncSettingOptions|null = null,
    ) {
        this.sourceCount = sourceCount;
        this.initialCapacity = initialCapacity;
        this.maxCapacity = maxCapacity;
        this.exceedRankCap = exceedRankCap;
    }

    public properties(
    ): {[name: string]: any} {
        let properties: {[name: string]: any} = {};

        if (this.sourceCount != null) {
            properties["sourceCount"] = this.sourceCount;
        }
        if (this.initialCapacity != null) {
            properties["initialCapacity"] = this.initialCapacity;
        }
        if (this.maxCapacity != null) {
            properties["maxCapacity"] = this.maxCapacity;
        }
        if (this.exceedRankCap != null) {
            properties["exceedRankCap"] = this.exceedRankCap;
        }

        return properties;
    }
}
