import { CdkResource, Stack } from "../../core/model";
import { GetAttr } from "../../core/func";
import NamespaceRef from "../ref/NamespaceRef";
import TakeOverTypeModel from "./TakeOverTypeModel";
import { NamespaceOptions } from "./options/NamespaceOptions";
export default class Namespace extends CdkResource {
    private readonly stack;
    private readonly name;
    private readonly description;
    /** @deprecated */
    private readonly transactionSetting;
    private readonly transactionSettingV2;
    private readonly changePasswordIfTakeOver;
    private readonly differentUserIdForLoginAndDataRetention;
    private readonly createAccountScript;
    private readonly authenticationScript;
    private readonly createTakeOverScript;
    private readonly doTakeOverScript;
    private readonly banScript;
    private readonly unBanScript;
    private readonly accountDeletionSetting;
    private readonly requestDeletionScript;
    private readonly cancelDeletionScript;
    private readonly executeDeletionScript;
    private readonly revocationSetting;
    private readonly logSetting;
    constructor(stack: Stack, name: string, options?: NamespaceOptions | null);
    alternateKeys(): string;
    resourceType(): string;
    properties(): {
        [name: string]: any;
    };
    ref(): NamespaceRef;
    getAttrNamespaceId(): GetAttr;
    masterData(takeOverTypeModels: TakeOverTypeModel[]): Namespace;
}
