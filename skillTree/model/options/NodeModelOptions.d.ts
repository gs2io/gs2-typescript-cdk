import { VerifyAction } from "../../../core/model";
export interface NodeModelOptions {
    metadata?: string | null;
    releaseVerifyActions?: VerifyAction[] | null;
    premiseNodeNames?: string[] | null;
}
