export default class MaintenanceModelRef {
    private readonly namespaceName;
    private readonly maintenanceName;
    constructor(namespaceName: string, maintenanceName: string);
    grn(): string;
}
