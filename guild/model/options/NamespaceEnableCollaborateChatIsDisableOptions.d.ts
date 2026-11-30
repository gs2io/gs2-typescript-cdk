import { TransactionSetting } from "../../../core/model";
import TransactionSettingV2 from "../TransactionSettingV2";
import { NotificationSetting } from "../../../core/model";
import { ScriptSetting } from "../../../core/model";
import { LogSetting } from "../../../core/model";
export interface NamespaceEnableCollaborateChatIsDisableOptions {
    description?: string | null;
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
    logSetting?: LogSetting | null;
    revision?: number | null;
}
