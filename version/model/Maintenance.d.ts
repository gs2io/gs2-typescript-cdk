import { MaintenanceOptions } from "./options/MaintenanceOptions";
export default class Maintenance {
    private readonly name;
    private readonly stopsAllApis;
    private readonly metadata;
    private readonly endAt;
    constructor(name: string, stopsAllApis: boolean, options?: MaintenanceOptions | null);
    properties(): {
        [name: string]: any;
    };
}
