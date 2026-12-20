import StartStateMachineByUserId from "../stampSheet/StartStateMachineByUserId";
import DeleteStatusByUserId from "../stampSheet/DeleteStatusByUserId";
export default class NamespaceRef {
    private readonly namespaceName;
    constructor(namespaceName: string);
    startStateMachine(args?: string | null, ttl?: number | null, userId?: string): StartStateMachineByUserId;
    deleteStatus(statusName: string, userId?: string): DeleteStatusByUserId;
    grn(): string;
}
