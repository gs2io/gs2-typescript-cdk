import TransactionSetting from "../../../core/model/TransactionSetting";
import TransactionSettingV2 from "../TransactionSettingV2";
import NotificationSetting from "../../../core/model/NotificationSetting";
import ScriptSetting from "../../../core/model/ScriptSetting";
import LogSetting from "../../../core/model/LogSetting";
import { NamespaceEnableCollaborateChat } from "../enums/NamespaceEnableCollaborateChat";
export interface NamespaceOptions {
    description?: string | null;
    /** @deprecated */
    transactionSetting?: TransactionSetting | null;
    transactionSettingV2?: TransactionSettingV2 | null;
    changeNotification?: NotificationSetting | null;
    joinNotification?: NotificationSetting | null;
    leaveNotification?: NotificationSetting | null;
    changeMemberNotification?: NotificationSetting | null;
    changeMemberNotificationIgnoreChangeMetadata?: boolean | null;
    receiveRequestNotification?: NotificationSetting | null;
    removeRequestNotification?: NotificationSetting | null;
    createGuildScript?: ScriptSetting | null;
    updateGuildScript?: ScriptSetting | null;
    joinGuildScript?: ScriptSetting | null;
    receiveJoinRequestScript?: ScriptSetting | null;
    leaveGuildScript?: ScriptSetting | null;
    changeRoleScript?: ScriptSetting | null;
    deleteGuildScript?: ScriptSetting | null;
    enableCollaborateChat?: NamespaceEnableCollaborateChat | null;
    collaborateChatNamespaceId?: string | null;
    logSetting?: LogSetting | null;
}
