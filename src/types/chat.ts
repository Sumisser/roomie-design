export enum MessageType {
  TEXT = 1, // 文本消息
  IMAGE_LINK = 2, // 图文链接
  IMAGE = 3, // 图片消息
  VIDEO = 4, // 视频消息
  VOICE = 5, // 语音消息
  FILE = 6, // 文件消息
  FRIEND_CARD = 7, // 好友名片
  MINI_PROGRAM = 8, // 小程序
  VIDEO_NUMBER_MESSAGE = 11, // 视频号消息
  VIDEO_NUMBER_LIVE_MESSAGE = 12, // 视频号直播消息
  GEOLOCATION_MESSAGE = 13, // 地理位置消息
  FORWARD_CHAT_RECORD = 14, // 转发的聊天记录
  AUDIO_VIDEO_CALL_INITIATED = 15, // 音视频通话消息(发起)
  AUDIO_VIDEO_CALL_COMPLETED = 16, // 音视频通话消息（完成）
  RED_PACKET = 19, // 红包消息
  BEIKE_IM = 20, // 贝壳IM消息
  SYSTEM_MESSAGE = 10000, // 系统消息
}

// 会话类型
export enum SessionType {
  PRIVATE = 1, // 私聊
  GROUP = 2, // 群聊
}

// 用户会话渠道
export enum UserSessionChannel {
  SYSTEM_AUTO = 0, // 系统自动分配
  SYSTEM_MANUAL = 1, // 系统手动分配
  YUNGUANJIA_CORE = 2, // 云管家分配
}

// 会话分配渠道码（assignChannel.code）
export enum AssignChannelCode {
  SYSTEM_AUTO = 0, // 系统自动分配
  SYSTEM_MANUAL = 1, // 系统手动分配
  YUNGUANJIA_CORE = 2, // 云管家分配
  // 根据实际业务需要添加更多值
  WORKBENCH = 5, // 工作台分配（触发工作台关闭会话接口）
  ACTIVE_START = 6, // 主动发起
  LEGAL = 7, // 法务
}

// 工作台关闭会话接口的会话类型
export enum WorkbenchChatType {
  PRIVATE_CHAT = 1, // 私聊
  GROUP_CHAT = 2, // 群聊
}

// 工作台关闭会话接口请求参数
export interface IWorkbenchCloseSessionParams {
  accountBusinessId: string; // 机器人标识ID
  customerBusinessId: string; // 客户标识ID（unionId、groupId、系统号等）
  chatType: WorkbenchChatType; // 会话类型,1=私聊；2=群聊
  opUcId?: number; // 操作人，0：系统，其他：操作人的 ucId（默认为系统）
  closeRemark?: string; // 关闭备注
}

// 客服号坐席状态
export enum UserSeatStatusCode {
  OFFLINE = 0, // 离线
  ONLINE = 1, // 在线
  FOLLOW_TICKET = 2, // 跟单
  SMALL_REST = 3, // 小休
  DINE = 4, // 就餐
  LEAVE = 5, // 离席
  TRAIN_SKILL = 51, // 技能培训
  INSPECT_TUTOR = 52, // 质检辅导
  MANAGE_INTERVIEW = 53, // 管理面谈
  TEAM_MEETING = 54, // 团队会议
  TEACH_NEW_STAFF = 55, // 带教新人
  LEAVE_OTHER = 56, // 其他
}

// 发送者类型
export enum SenderType {
  ROBOT, // 机器人发送
  CUSTOMER, // 客户发送
}

export const SenderRoleType = {
  1: "@企微",
  100: "@企微",
  101: "@企微",
  2: "@微信",
  3: "@外部企微",
  4: "@IM客户",
};

export enum UserLoginStatus {
  NOT_LOGIN = 0, // 未登录
  LOGIN = 1, // 已登录
}

export enum MessageStatus {
  pending, // 发送中
  success, // 发送成功
  failed, // 发送失败
}

export enum Gender {
  ENABLE = 0, // 未知性别
  MALE = 1, // 男性
  FEMALE = 2, // 女性
}

export enum FriendStatus {
  NORMAL = 1, // 正常
  BLACKLIST = 2, // 黑名单
  DELETE = 3, // 删除
}

export enum SessionStatus {
  INIT = 0, // 初始化
  IN_SESSION = 1, // 会话中
  END = 2, // 会话结束
  EXCEPTION_END = 3, // 会话异常结束
}

export enum MemberRoleType {
  EMPLOYEE = 1, // 员工
  WECHAT_EXTERNAL_CONTACT = 2, // 微信外部联系人
  CORP_WECHAT_EXTERNAL_CONTACT = 3, // 企业微信外部联系人
  ROBOT = 100, // 业务机器人
  AI_ROBOT = 101, // ai机器人
}

export enum TOP_ENUM {
  NOT_TOP, // 未置顶
  TOP, // 置顶
}

export enum SESSION_LIST_TYPE {
  CURRENT = "current",
  HISTORY = "history",
  CONTACTS = "contacts",
  INTERNAL = "internal",
}

// 新进消息类型-是否回复
export enum NEW_SESSION_TYPE {
  UN_REPLY = 0, // 未回复
  REPLIED = 1, // 已回复
}

export enum TransferType {
  SYSTEM_ASSIGN = 0, // 系统分配
  MANUAL_TRANSFER = 1, // 人工转入
  AI_TRANSFER = 2, // AI转入
}

// 会话排序方式
export enum SESSION_SORT_TYPE {
  BY_LATEST_MESSAGE = 0, // 按会话的最新消息排序
  BY_GROUP = 1, // 按会话分组进行排序
}

export enum SystemMessageType {
  SESSION_SUMMARY = "10001", // 会话总结
  INFO_COLLECTION_CONFIRM = "10005", // 信息获取确认
  GROUP_NOTICE = "10006", // 群公告
  EXTERNAL_COLLABORATION_TASK = "10007", // 外部协同任务
}

export enum ClickTypes {
  SEND = 1, // 发送
  COPY = 2, // 复制
  CLOSE = 3, // 关闭
  HELP = 4, // 有帮助
  NOT_HELP = 5, // 无帮助
}

export enum BizType {
  PREVIOUS_SUMMARY = 10, // 会话总结
  RECOMMEND_REPLY = 45, // 智能检索接待
  INTELLIGENT_ASSISTANT = 47, // AI智能小助手
}

export enum IsUseFul {
  NOT_EVALUATION = 0, // 未评价
  NOT_USEFUL = 1, // 无帮助
  USEFUL = 2, // 有帮助
}

export enum PreFeelingSummarizeStatus {
  GENERATING = 0, // 生成中
  FAILED = 1, // 生成失败
  SUCCESS = 2, // 成功
  TIME_OUT_SUCCESS = 3, // 超时
}

export enum ActionStatus {
  MANUAL = 1, // 人工介入
  NON_MANUAL = 0, // 非人工介入
  INVALID = -1, // 无效值
}

export enum IvrChannelCode {
  SINAN = 1, // 司南外呼
}
// 转介和关闭配置相关类型
export interface TransferAndCloseConfigParams {
  sessionId: string;
}

export interface TransferSessionBizLineConfig {
  bizTypeAndRobotRoleInfoList: Array<{
    key: string;
    value: string;
  }>;
  cityInfoList: Array<{
    key: string;
    value: string;
  }>;
}

export interface TransferAndCloseConfig {
  bizLineCode: string;
  bizLineName: string;
  canClose: boolean;
  canTransfer: boolean;
  transferSessionBizLineConfig?: TransferSessionBizLineConfig;
}

export interface TransferAndCloseConfigResp {
  config: TransferAndCloseConfig;
}

// 统一关闭会话接口相关类型
export interface CloseMixedSessionParams {
  sessionId: string;
  closeReason?: string;
}

// 统一转介会话接口相关类型
export interface TransferMixedSessionParams {
  sessionId: string;
  targetUserId?: string;
  targetUserName?: string;
  customerType?: string;
  cityCode?: string;
  reason?: string;
  accountGroupIds?: number[];
}

// 查询可转介成员接口相关类型
export interface QueryTransferableAgentListParams {
  keyWord?: string; // 关键字
  cityCode?: string; // 城市编码
  customerType: string; // 用户类型（必填）
}

export interface TransferableAgent {
  customerServiceAccount: string; // 圈量客服号登录账号
  realCode: number; // 人员ucCode
  realName: string; // 人员名称
  workStatus: number; // 上下班状态.1：上班, 2：下班
}

export interface TransferableAgentGroup {
  groupName: string; // 组名
  accountList: TransferableAgent[]; // 人员列表
}

export interface QueryTransferableAgentListResp {
  agentList: TransferableAgentGroup[]; // 可转介坐席列表
}

// 查询可转介人数接口类型
export interface QueryTransferableCountParams {
  cityCode?: string; // 城市编码
  customerType: string; // 用户类型（必填）
  accountGroupIds?: number[]; // 客服组id列表
}

export interface QueryCustomerServiceGroupsParams {
  cityCode?: string; // 城市编码
  customerType: string; // 用户类型（必填）
}

// 机器人来源平台类型
export enum RobotSrcType {
  UNKNOWN = -1, // 未知
  WEWORK = 1, // 企业微信
  BEIKE_OFFICIAL_ACCOUNT = 2, // 贝壳IM平台公众号
  BEIKE_PERSONAL = 3, // 贝壳IM平台个人
}
