import { CdkResource, Stack } from "../../core/model";
import { GetAttr } from "../../core/func";
import NamespaceRef from "../ref/NamespaceRef";
import CategoryModel from "./CategoryModel";
import { NamespaceOptions } from "./options/NamespaceOptions";
export default class Namespace extends CdkResource {
    private readonly stack;
    private readonly name;
    private readonly description;
    /** @deprecated */
    private readonly transactionSetting;
    private readonly transactionSettingV2;
    private readonly allowCreateRoom;
    private readonly messageLifeTimeDays;
    private readonly enableBackendPostBan;
    private readonly postMessageScript;
    private readonly createRoomScript;
    private readonly deleteRoomScript;
    private readonly subscribeRoomScript;
    private readonly unsubscribeRoomScript;
    private readonly postNotification;
    private readonly logSetting;
    constructor(stack: Stack, name: string, options?: NamespaceOptions | null);
    alternateKeys(): string;
    resourceType(): string;
    properties(): {
        [name: string]: any;
    };
    ref(): NamespaceRef;
    getAttrNamespaceId(): GetAttr;
    masterData(categoryModels: CategoryModel[]): Namespace;
}
