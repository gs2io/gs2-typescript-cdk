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
    allowCreateRoom?: boolean | null;
    messageLifeTimeDays?: number | null;
    enableBackendPostBan?: boolean | null;
    postMessageScript?: ScriptSetting | null;
    createRoomScript?: ScriptSetting | null;
    deleteRoomScript?: ScriptSetting | null;
    subscribeRoomScript?: ScriptSetting | null;
    unsubscribeRoomScript?: ScriptSetting | null;
    postNotification?: NotificationSetting | null;
    logSetting?: LogSetting | null;
}
