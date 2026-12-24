import NodeModelRef from "./NodeModelRef";
import MarkReleaseByUserId from "../stampSheet/MarkReleaseByUserId";
import { AcquireAction } from "../../core/model";
import MarkResetByUserId from "../stampSheet/MarkResetByUserId";
import VerifyStatusByUserId from "../stampSheet/VerifyStatusByUserId";
import { StatusVerifyType } from "../stampSheet/enums/StatusVerifyType";
export default class NamespaceRef {
    private readonly namespaceName;
    constructor(namespaceName: string);
    nodeModel(nodeModelName: string): NodeModelRef;
    markRelease(propertyId: string, nodeModelNames: string[], revertAcquireActions?: AcquireAction[] | null, userId?: string): MarkReleaseByUserId;
    markReset(propertyId: string, expectedRevision?: number | null, userId?: string): MarkResetByUserId;
    verifyStatus(propertyId: string, nodeModelName: string, verifyType: StatusVerifyType, userId?: string): VerifyStatusByUserId;
    grn(): string;
}
