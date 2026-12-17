import VersionModelRef from "./VersionModelRef";
import MaintenanceModelRef from "./MaintenanceModelRef";
export default class NamespaceRef {
    private readonly namespaceName;
    constructor(namespaceName: string);
    versionModel(versionName: string): VersionModelRef;
    maintenanceModel(maintenanceName: string): MaintenanceModelRef;
    grn(): string;
}
