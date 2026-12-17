import { CdkResource, Stack } from "../../core/model";
import VersionModel from "./VersionModel";
import MaintenanceModel from "./MaintenanceModel";
export default class CurrentMasterData extends CdkResource {
    private readonly version;
    private readonly namespaceName;
    private readonly versionModels;
    private readonly maintenanceModels;
    constructor(stack: Stack, namespaceName: string, versionModels: VersionModel[], maintenanceModels: MaintenanceModel[]);
    alternateKeys(): string;
    resourceType(): string;
    properties(): {
        [name: string]: any;
    };
}
