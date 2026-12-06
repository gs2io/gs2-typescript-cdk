import { CompletedMissionTaskOptions } from "./options/CompletedMissionTaskOptions";
export default class CompletedMissionTask {
    private readonly missionGroupName;
    private readonly missionTaskName;
    constructor(missionGroupName: string, missionTaskName: string, options?: CompletedMissionTaskOptions | null);
    properties(): {
        [name: string]: any;
    };
}
