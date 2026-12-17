import { MaintenanceModelOptions } from "./options/MaintenanceModelOptions";
export default class MaintenanceModel {
    private readonly name;
    private readonly scheduleEventId;
    private readonly metadata;
    private readonly denySecurityPolicyId;
    private readonly allowUserIds;
    constructor(name: string, scheduleEventId: string, options?: MaintenanceModelOptions | null);
    properties(): {
        [name: string]: any;
    };
}
