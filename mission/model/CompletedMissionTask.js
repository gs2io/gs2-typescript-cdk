"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CompletedMissionTask {
    constructor(missionGroupName, missionTaskName, options = null) {
        this.missionGroupName = missionGroupName;
        this.missionTaskName = missionTaskName;
    }
    properties() {
        let properties = {};
        if (this.missionGroupName != null) {
            properties["missionGroupName"] = this.missionGroupName;
        }
        if (this.missionTaskName != null) {
            properties["missionTaskName"] = this.missionTaskName;
        }
        return properties;
    }
}
exports.default = CompletedMissionTask;
//# sourceMappingURL=CompletedMissionTask.js.map