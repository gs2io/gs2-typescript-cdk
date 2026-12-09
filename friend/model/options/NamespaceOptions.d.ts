import TransactionSetting from "../../../core/model/TransactionSetting";
import TransactionSettingV2 from "../TransactionSettingV2";
import ScriptSetting from "../../../core/model/ScriptSetting";
import NotificationSetting from "../../../core/model/NotificationSetting";
import LogSetting from "../../../core/model/LogSetting";
export interface NamespaceOptions {
    description?: string | null;
    /** @deprecated */
    transactionSetting?: TransactionSetting | null;
    transactionSettingV2?: TransactionSettingV2 | null;
    enableBlackListRestriction?: boolean | null;
    followScript?: ScriptSetting | null;
    unfollowScript?: ScriptSetting | null;
    sendRequestScript?: ScriptSetting | null;
    cancelRequestScript?: ScriptSetting | null;
    acceptRequestScript?: ScriptSetting | null;
    rejectRequestScript?: ScriptSetting | null;
    deleteFriendScript?: ScriptSetting | null;
    updateProfileScript?: ScriptSetting | null;
    followNotification?: NotificationSetting | null;
    receiveRequestNotification?: NotificationSetting | null;
    cancelRequestNotification?: NotificationSetting | null;
    acceptRequestNotification?: NotificationSetting | null;
    rejectRequestNotification?: NotificationSetting | null;
    deleteFriendNotification?: NotificationSetting | null;
    logSetting?: LogSetting | null;
}
