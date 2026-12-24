import { RevocationSettingOptions } from "./options/RevocationSettingOptions";
export default class RevocationSetting {
    private readonly revokeOnDeleteTakeOver;
    private readonly revokeOnDeleteAccount;
    constructor(revokeOnDeleteTakeOver: boolean, revokeOnDeleteAccount: boolean, options?: RevocationSettingOptions | null);
    properties(): {
        [name: string]: any;
    };
}
