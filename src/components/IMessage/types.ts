// 贝壳IM消息类型枚举
export enum BeiKeImMsgType {
  // 基础房源卡片系列
  HOUSE_CARD = 1, // 普通房源
  HOUSE_CARD_V2 = 2, // VR/带看房源 (V2)
  HOUSE_CARD_V3 = 3, // 房源 (V3)
  OPEN_DAY_CARD = 5, // 开放日
  BUILDING_CARD = 6, // 楼盘卡片
  COMMUNITY_CARD = 7, // 小区卡片
  COMMUNITY_ALERT = 8, // 小区推送提醒
  HOT_SALE_CARD = 99, // 热销卡片
  RICH_TEXT_HTML = 120, // 富文本HTML消息
  MENU_CARD = 121, // 菜单交互卡片 (121)
  GROUP_INVITATION = 122, // 群邀请/名片 (122)
  DECORATION_CARD = 125, // 装修/通用营销卡片 (125)
  MULTI_IMAGE_CARD = 211, // 多图卡片
  RICH_TEXT_CARD = 310, // 带图富文本卡片
  SIMPLE_LINK_CARD = 320, // 简单链接卡片
  GENERAL_DYNAMIC_CARD = 330, // 通用动态卡片消息
  UNIVERSAL_CARD = 331, // 通用型复杂卡片
  RECOMMENDATION_CARD = 600, // 推荐卡片 (600)
  BUSINESS_ALERT = 601, // 业务提示/升级 (601)
  AI_ASSISTANT = 804, // AI 助手 (804)
  SYSTEM_HINT = -7, // 系统提示消息
  CHARACTERIZED_HINT = 124, // 角色化提示消息
}

// -7: 系统提示消息
export interface ISystemHintPayload {
  notice: string; // 包含 HTML
  desc: string;
  push_content?: string;
}

// 124: 角色化提示消息
export interface ICharacterizedHintPayload {
  sender_content: string;
  receiver_content: string; // 展示这个
  push_content?: string;
  desc: string;
}

// 房源卡片消息payload结构
export interface IBuildingCardPayload {
  buildingId: string;
  buildingName: string;
  buildingImgUrl: string;
  avgPrice: string;
  area: string;
  roomType: string;
  address: string;
  cityCode: string;
  projectName: string;
  schemeUrl: string;
  fromType: number;
}

// 小区卡片消息payload结构
export interface ICommunityCardPayload {
  communityId: string;
  communityTitle: string;
  onSaleCount: number;
  districtName: string;
  bizCircleName: string;
  communityImageUrl: string;
  communityUrl: string;
  communityUrlScheme: string;
}

// 小区推送提醒payload结构（外层）
export interface ICommunityAlertPayload {
  alert: string;
  data: string; // 嵌套的JSON字符串，解析后为 ICommunityCardPayload
}

// 99: 热销卡片
export interface IHotSaleCardPayload {
  title: string;
  content: string;
  url: string;
  coverUrl: string;
}

// 211: 多图卡片
export interface IMultiImageCardPayload {
  images: string[];
  bizId: string;
}

// 310: 带图富文本卡片
export interface IRichTextCardPayload {
  title: string;
  content: string;
  supportRichText?: boolean;
  url?: string;
  scheme?: string;
  images?: string[];
  bizId?: string;
}

// 320: 简单链接卡片
export interface ISimpleLinkCardPayload {
  url: string;
  bizId: string;
}

// 330: 通用动态卡片消息 (原版本升级提示)
export interface IGeneralDynamicCardPayload {
  scheme: string;
  desc: string;
  push_content?: string;
  sync?: boolean;
}

export interface IUniversalCardField {
  fieldKey: string;
  name: string;
  value: string;
  unit?: string;
  inputType?: string;
  required?: boolean;
  minValue?: number;
  maxValue?: number;
  tip?: string;
  options?: any;
}

export interface IUniversalCardButton {
  title: string;
  actionUrl: string;
}

// 331: 通用型复杂卡片
export interface IUniversalCardPayload {
  cardID: number;
  desc: string;
  pushContent?: string;
  webScheme?: string;
  nativeScheme?: string;
  uiModel: {
    // 兼容旧版纯净排布
    content1?: string;
    content2?: string;
    content3?: string;
    images?: string[];

    // 新版业务卡片字段
    title?: string;
    subTitle?: string;
    imageUrl?: string;
    status?: string | number;
    isHistory?: number;
    fieldList?: IUniversalCardField[];
    calculationBtn?: IUniversalCardButton;
    addBtn?: IUniversalCardButton;
    totalPrice?: string;
    totalPriceUnit?: string;
    coverPic?: string;

    // 税费计算/房源相关卡片字段
    style?: string;
    header?: {
      bannerUrl?: string;
      title: string;
      subtitle?: string;
    };
    propertyInfo?: {
      houseCode: string;
      name: string;
      thumbnail?: string;
      totalPrice?: string;
      totalUnit?: string;
      avgPrice?: string;
      avgUnit?: string;
    };
    budgetRange?: {
      max: number;
      min: number;
    };
    actions?: {
      primaryButton?: {
        text: string;
        actionUrl: string;
      };
    };
    data?: {
      fieldList?: IUniversalCardField[];
      calculationBtn?: IUniversalCardButton;
      addBtn?: IUniversalCardButton;
      [key: string]: any;
    };
  };
  collapse?: boolean;
  collapseText?: string;
}

// 121: 菜单交互卡片
export interface IMenuCardPayload {
  content: string; // 可能包含 HTML
  desc: string;
  menus: Array<{
    name: string;
    type: string;
    key: string;
  }>;
}

// 122: 群邀请/名片
export interface IGroupInvitationPayload {
  name: string;
  avatar: string;
  content: string;
  desc: string;
  sign?: string;
}

// 125: 装修/通用营销卡片
export interface IDecorationCardPayload {
  image_url: string;
  text_title: string;
  text_content1?: string;
  text_content2?: string;
  label_text?: string;
  desc?: string; // 兼容性提示
  push_content?: string;
}

// 600: 推荐卡片
export interface IRecommendationCardPayload {
  desc: string;
  content: {
    communityTitle: string;
    communityImageUrl: string;
    districtName?: string;
    bizCircleName?: string;
    onSaleCount?: number;
    [key: string]: any;
  };
}

// 601: 业务提示(类似 330, 但 content 是 JSON string)
export interface IBusinessAlertPayload {
  desc: string;
  content: string; // JSON string
}

// 804: AI 助手 / 房价智能提示
export interface IAiAssistantAnswer {
  // 旧版结构
  desc?: string; // 这个通常是展示文案
  type?: string;
  payload?: string; // JSON string: {text: "..."}
  // 新版结构 (房价智能提示)
  text?: string;
  confidence?: number;
}

export interface IAiAssistantPayload {
  icon: string;
  label: string;
  tips: string;
  answer: IAiAssistantAnswer[];
  desc?: string;
  // 新版字段 (房价智能提示)
  tail?: string; // 单位说明，如 "单位：万元"
  type?: string; // 类型，如 "price"
  msg_id?: number;
  house_code?: string;
}

// 1, 2, 3: 房源卡片 (通用)
export interface IHouseCardPayload {
  houseCode: string;
  houseName: string;
  houseImgUrl: string;
  houseType?: number; // 1：二手房；2：租房；3：租房（分散式公寓） 4: 旅居
  houseState?: number; // 1: 在售；2：已售；3：停售
  houseHallCount?: number;
  houseBedroomCount?: number;
  area?: number;
  price?: number;
  orientation?: string;
  schemeUrl?: string;
  isPriceNotOnly?: number; // 0:不是多方报价，1是多方报价
  buttons?: Array<{ text: string; action: string; target_ucid?: string }>;
  brandLabel?: string;
  lineText1?: string;
  lineText2?: string;
  lineText3?: string;
  desc?: string;
  price_text?: string; // 兼容字段
  [key: string]: any;
}

// 5: 开放日
export interface IOpenDayCardPayload {
  title: string;
  address: string;
  startTime: number;
  endTime: number;
  footer?: string;
  houseCount?: number;
}

// Display 卡片 ID 枚举
export enum DisplayCardID {
  HOUSE_RECOMMEND = 1011, // 房源推荐卡片
  HOUSE_LIST = 1012, // 房源列表卡片
  MARKET_TREND = 1015, // 行情卡片
  BUTLER_CARD = 1017, // 管家卡片（简单文本）
  AGENT_CARD = 1018, // 经纪人卡片
  RANKING_LIST = 1019, // 榜单卡片
  HOUSE_SIMPLE = 1020, // 房源卡片（简单文本）
  COMPACT_CARD = 1021, // 简约卡片
  EXPERT_CHAT_CARD = 1022, // 专家对话卡片
  QUICK_REPLY_CARD = 1023, // 快捷回复卡片
  DYNAMIC_CARD = 1025, // 动态卡片
  PURCHASE_ABILITY = 1100, // 购房能力评估
  LOAN_CALCULATOR = 1101, // 贷款计算器
  TAX_CALCULATOR = 1102, // 税费计算
  HOUSE_PURCHASE_PLAN = 1103, // 购房成本规划
  REDEMPTION_PROCESS = 1104, // 赎楼流程查询
  REDEMPTION_COST = 1105, // 赎楼成本计算
  EXPERT_CARD = 1016, // 专家卡片
  FIND_HOUSE_AGENT_CARD = 2001, // 专属找房客服卡片
  HOUSE_DATA_CARD = 2, // 房源数据分享卡片
  GROUP_EXPERT_CARD = 2003, // 区域专家卡片
  INTELLIGENCE_CARD = 2005, // 情报卡片
}

// 购房能力评估卡片 - 结果列表项
export interface IPurchaseAbilityListItem {
  planType: string;
  firstLevelFieldList?: IResultField[];
  secondLevelFieldList?: IResultField[];
  thirdLevelFieldList?: IResultField[];
}

// Display 字段类型 - 购房能力评估卡片
export interface IDisplayPurchaseAbilityCard {
  cardID: DisplayCardID.PURCHASE_ABILITY;
  title: string;
  imageUrl?: string;
  subTitle: string;
  status: "0" | "1" | 0 | 1; // 0=编辑状态, 1=结果状态
  popInfo?: Record<string, any>;
  fieldList?: IUniversalCardField[]; // 兼容旧版
  list?: IPurchaseAbilityListItem[];
  defaultPlanType?: string;
  questionList?: IQuestionItem[];
  bottomText?: string;
  calculationBtn?: IUniversalCardButton;
  addBtn?: IUniversalCardButton;
  propertyInfo?: ITaxPropertyInfo;
  budgetRange?: ITaxBudgetRange;
}

// 贷款计算器字段选项
export interface ILoanFieldOption {
  label: string;
  value: string;
  subField?: ILoanField | null;
  businessField?: ILoanField;
  providentField?: ILoanField;
}

// 贷款计算器字段
export interface ILoanField {
  fieldKey: string;
  name: string;
  inputType: "radio" | "select" | "numberInput" | "numberSelect";
  required?: boolean;
  options?: ILoanFieldOption[];
  value?: string | null;
  tip?: string | null;
  unit?: string | null;
  minValue?: number | null;
  maxValue?: number | null;
}

// 贷款计算器按钮
export interface ILoanAction {
  title: string;
  actionUrl?: string;
  type?: "alert" | string;
}

// 简单测算卡片
export interface ISimpleCalculation {
  title: string;
  fields: ILoanField[];
  action: ILoanAction;
}

// 智能测算卡片
export interface IAiCalculation {
  title: string;
  icon?: string;
  desc: string;
  imageUrl?: string;
  action: ILoanAction;
}

// AI弹窗页面
export interface IAiPopPage {
  title: string;
  imageUrl?: string;
  subTitle?: string;
  status?: string;
  basicInfo?: {
    title: string;
    fieldList: ILoanField[];
  };
  shouTaoQualification?: ILoanField;
  depositProvidentLoan?: ILoanField;
  buyHousePlan?: {
    title: string;
    fieldList: ILoanField[];
  };
}

// 计算结果额外信息
export interface IExtraInfo {
  tip?: string;
  value: string | number;
  icon?: string;
  color?: string;
}

// 计算结果字段
export interface IResultField {
  fieldKey: string;
  name: string;
  unit?: string;
  value: string;
  extraInfo?: IExtraInfo;
}

// 计算结果列表项
export interface ICalculationResultItem {
  title: string;
  value: string;
  firstLevelField: IResultField;
  secondLevelFieldList: IResultField[];
}

// 计算结果
export interface ICalculationResult {
  resultType: "Simple" | "AI";
  title: string;
  imageUrl?: string;
  subTitle?: string;
  defaultType?: string;
  list: ICalculationResultItem[];
  reCalculationBtn?: ILoanAction;
  detailBtn?: ILoanAction;
  bottomBtn?: ILoanAction;
}

// 问题列表项
export interface IQuestionItem {
  title: string;
  actionUrl: string;
}

// Display 字段类型 - 贷款计算器卡片
export interface IDisplayLoanCalculatorCard {
  cardID: DisplayCardID.LOAN_CALCULATOR;
  isHistory?: "0" | "1" | 0 | 1;
  cardType: "info" | "result";
  defaultInfoType?: "simple" | "ai";
  simpleCalculation?: ISimpleCalculation;
  aiCalculation?: IAiCalculation;
  aiPopPage?: IAiPopPage;
  calculationResult?: ICalculationResult;
  questionList?: IQuestionItem[];
}

// 税费计算卡片 - 房源信息
export interface ITaxPropertyInfo {
  houseCode: string;
  name: string;
  thumbnail: string;
  totalPrice: string;
  totalUnit: string;
  avgPrice: string;
  avgUnit: string;
  actionUrl?: string;
}

// 税费计算卡片 - 预算范围
export interface ITaxBudgetRange {
  max: number;
  min: number;
}

// 税费计算卡片 - 费用项
export interface ITaxFeeItem {
  key: string;
  tip: string;
  value: string | null;
  unit: string;
  text?: string; // 当 value 为 null 时显示的文本，如 "免征"
}

// 税费计算卡片 - 费用区域
export interface ITaxSection {
  key: string;
  tip: string;
  value: string;
  unit: string;
  items: ITaxFeeItem[];
}

// 税费计算卡片 - 按钮
export interface ITaxButton {
  key?: string;
  text: string;
  actionUrl?: string;
}

// 税费计算卡片 - 操作区域
export interface ITaxActions {
  secondaryButton?: ITaxButton;
  primaryButton?: ITaxButton;
}

// Display 字段类型 - 税费计算卡片
export interface IDisplayTaxCalculatorCard {
  cardID: DisplayCardID.TAX_CALCULATOR;
  style: "0" | "1" | "2" | 0 | 1 | 2; // 0=空状态, 1=房源, 2=详情
  isHistory?: "0" | "1" | 0 | 1; // 1=结束不可编辑交互
  header: {
    bannerUrl?: string;
    title: string;
    subtitle: string;
  };
  propertyInfo?: ITaxPropertyInfo;
  budgetRange?: ITaxBudgetRange;
  sections?: ITaxSection[];
  actions: ITaxActions;
  disclaimer?: string;
}

// 购房成本规划卡片 - AI 弹窗页面基本信息
export interface IHousePlanBasicInfo {
  title: string;
  fieldList: ILoanField[];
}

// 购房成本规划卡片 - 购房方案
export interface IHousePlanBuyingPlan {
  title: string;
  fieldList: ILoanField[];
}

// 购房成本规划卡片 - AI 弹窗页面
export interface IHousePlanAiPopPage {
  title: string;
  imageUrl?: string;
  subTitle?: string;
  status?: string;
  basicInfo?: IHousePlanBasicInfo;
  shouTaoQualification?: ILoanField;
  depositProvidentLoan?: ILoanField;
  buyHousePlan?: IHousePlanBuyingPlan;
}

// 购房成本规划卡片 - 汇总信息
export interface IHousePlanSummary {
  key: string;
  tip: string;
  value: string;
  unit: string;
}

// 购房成本规划卡片 - 富文本标签
export interface IHousePlanRichText {
  name: string;
  textColor: string;
  bgColor: string;
}

// 购房成本规划卡片 - 结果区域项
export interface IHousePlanSection {
  key: string;
  tip: string;
  value: string;
  unit?: string;
  richText?: IHousePlanRichText;
}

// 购房成本规划卡片 - 操作按钮
export interface IHousePlanActions {
  primaryButton?: {
    text: string;
    type?: string;
    actionUrl?: string;
  };
  detailButton?: {
    text: string;
    type?: string;
    actionUrl?: string;
  };
}

// 2001: 专属找房客服卡片
export interface IDisplayFindHouseAgentCard {
  cardID: Extract<DisplayCardID, DisplayCardID.FIND_HOUSE_AGENT_CARD> | 2001;
  uiModel: {
    avatar: string;
    name: string;
    addWxScheme?: string;
    brand?: string;
    desc?: string;
  };
  extra?: Record<string, any>;
}

// 2003: 区域专家卡片
export interface IDisplayGroupExpertCard {
  cardID: Extract<DisplayCardID, DisplayCardID.GROUP_EXPERT_CARD> | 2003;
  uiModel: {
    avatar: string;
    name: string;
    groupScheme?: string;
    agentUcid?: string;
    tag?: string;
    brand?: string;
    shopName?: string;
  };
  extra?: Record<string, any>;
}

// 2: 房源数据分享卡片
export interface IDisplayHouseDataCard {
  cardID: Extract<DisplayCardID, DisplayCardID.HOUSE_DATA_CARD> | 2;
  expiresTime?: number;
  webScheme?: string;
  nativeScheme?: string;
  uiModel: {
    imageUrl?: string;
    title?: string;
    subTitle?: string;
    price?: string;
    rentPriceUnit?: string;
    houseCode?: string;
    recommendReason?: string;
    originalPrice?: string;
    [key: string]: any;
  };
  extra?: Record<string, any>;
}

// 2005: 情报推荐卡片
export interface IDisplayIntelligenceCard {
  cardID: Extract<DisplayCardID, DisplayCardID.INTELLIGENCE_CARD> | 2005;
  uiModel: {
    topDesc?: string;
    questionEnum?: number;
    entityId?: string;
    followQuestion?: Array<{
      questionDesc?: string;
      questionType?: number;
      followTimes?: number;
    }>;
    intelligenceInfo?: Array<{
      resblockName?: string;
      resblockSearchScheme?: string;
      resblockComment?: string[];
      houseCard?: {
        houseCode?: string;
        houseComment?: string;
        houseDesc?: string;
        pic?: string;
        price?: string;
        priceUnit?: string;
        houseDetailScheme?: string;
      };
    }>;
  };
  extra?: Record<string, any>;
}

// Display 字段类型 - 购房成本规划卡片
export interface IDisplayHousePurchasePlanCard {
  cardID: DisplayCardID.HOUSE_PURCHASE_PLAN;
  style: "0" | "1" | "2" | 0 | 1 | 2; // 0=空状态, 1=填写信息, 2=结果
  isHistory?: "0" | "1" | 0 | 1;
  header: {
    bannerUrl?: string;
    title: string;
    subtitle: string;
  };
  propertyInfo?: ITaxPropertyInfo;
  budgetRange?: ITaxBudgetRange;
  aiPopPage?: IHousePlanAiPopPage;
  summary?: IHousePlanSummary;
  warningTip?: string;
  sections?: IHousePlanSection[];
  actions: IHousePlanActions;
  disclaimer?: string;
}

// 房源列表卡片 - 房源项
export interface IHouseListItem {
  title: string;
  subTitle: string;
  totalPrice: string;
  totalPriceUnit: string;
  houseCode: string | number;
  actionUrl?: string;
  coverPic: string;
}

// 房源列表卡片 - 操作区域
export interface IHouseListActionArea {
  buttonText: string;
  actionUrl: string;
}

// Display 字段类型 - 房源列表卡片
export interface IDisplayHouseListCard {
  cardID: DisplayCardID.HOUSE_LIST;
  list: IHouseListItem[];
  actionArea?: IHouseListActionArea;
  actionUrl?: string;
}

// Display 字段类型 - 管家卡片（简单文本）
export interface IDisplayButlerCard {
  cardID: DisplayCardID.BUTLER_CARD;
  avatar: string;
  avatarTag?: string;
  title: string;
  subTitle: string;
  ucid: string | number;
  titleTag?: string;
  coverPic?: string;
  actionArea?: {
    guideText: string;
    buttonText: string;
    actionUrl: string;
  };
  actionUrl?: string;
}

// Display 字段类型 - 房源卡片（简单文本）
export interface IDisplayHouseSimpleCard {
  cardID: DisplayCardID.HOUSE_SIMPLE;
  houseCode: string | number;
  title: string;
  totalPrice: string;
  totalPriceUnit: string;
  actionUrl?: string;
  coverPic?: string;
}

// 赎楼流程查询卡片 - 按钮
export interface IRedemptionActionBtn {
  title: string;
  actionUrl: string;
}

// 赎楼流程查询卡片 - 时间信息
export interface IRedemptionTime {
  timeTip: string;
  timeValue: string;
  timeUnit: string;
}

// 赎楼流程查询卡片 - 银行信息
export interface IRedemptionBank {
  bankKey: string;
  bankValue: string;
  bankBranchKey: string;
  bankBranchValue: string;
}

// 赎楼流程查询卡片 - 流程项详情
export interface IRedemptionProcessItem {
  itemKey: string;
  itemValue: string;
  itemHighlight?: string;
}

// 赎楼流程查询卡片 - 流程组
export interface IRedemptionProcessGroup {
  processItemTitle: string;
  processItems: IRedemptionProcessItem[];
}

// 赎楼流程查询卡片 - 指引链接
export interface IRedemptionGuide {
  title: string;
  actionUrl: string;
}

// 赎楼流程查询卡片 - 输入数据 (Status 0/1)
export interface IRedemptionDataInput {
  bankKey: string;
  bankValue: string;
  bankBranchKey: string;
  bankBranchValue: string;
  actionBtn: IRedemptionActionBtn;
}

// 赎楼流程查询卡片 - 结果数据 (Status 2)
export interface IRedemptionDataResult {
  time: IRedemptionTime;
  bank: IRedemptionBank;
  process: IRedemptionProcessGroup[];
  actionBtn: IRedemptionActionBtn;
  bottomText1: string;
  bottomText2: string;
  guides: IRedemptionGuide[];
}

// Display 字段类型 - 赎楼流程查询卡片 (1104)
export interface IDisplayRedemptionProcessCard {
  cardID: DisplayCardID.REDEMPTION_PROCESS;
  title: string;
  status: 0 | 1 | 2;
  isHistory: 0 | 1;
  data?: IRedemptionDataInput;
  data2?: IRedemptionDataResult;
}

// 赎楼成本计算 - 输入数据
export interface IRedemptionCostDataInput {
  keyTitle: string;
  keyValue?: string;
  unit: string;
  actionBtn: {
    title: string;
    actionUrl: string;
  };
}

// 赎楼成本计算 - 结果项
export interface IRedemptionCostResultValue {
  leftKeyTitle: string;
  leftKeyValue: string;
  rightKeyTitle: string;
  rightKeyValue: string;
}

// 赎楼成本计算 - 提示项
export interface IRedemptionCostTip {
  text: string;
  highlight?: string;
}

// 赎楼成本计算 - 结果数据
export interface IRedemptionCostDataResult {
  resultValue: IRedemptionCostResultValue;
  tips: IRedemptionCostTip[];
  bottomText: string;
  actionBtn: {
    title: string;
    actionUrl: string;
  };
  guides?: Array<{
    title: string;
    actionUrl: string;
  }>;
}

// Display 字段类型 - 赎楼成本计算卡片 (1105)
export interface IDisplayRedemptionCostCard {
  cardID: DisplayCardID.REDEMPTION_COST;
  title: string;
  subtitle?: string;
  status: 0 | 1 | 2;
  isHistory: 0 | 1;
  data?: IRedemptionCostDataInput;
  data2?: IRedemptionCostDataResult;
}

// Display 字段类型 - 专家卡片 (1016)
export interface IDisplayExpertCard {
  cardID: DisplayCardID.EXPERT_CARD;
  avatar: string;
  ucid: number | string;
  title: string;
  titleTag?: string; // 平台文字角标url
  subTitle: string;
  coverPic?: string;
  actionArea?: {
    buttonText: string;
    actionUrl: string;
  };
  actionUrl?: string;
}

// 榜单卡片 - 榜单项
export interface IRankingListItem {
  coverPic: string;
  houseCode: string | number;
  rank: number;
  rankTag?: string; // 排名角标图片URL
  recommendReason?: string; // 推荐理由
  title: string;
  totalPrice: string;
  totalPriceUnit: string;
  actionUrl?: string;
}

// 榜单卡片 - 标题区域
export interface IRankingTitleArea {
  coverIcon?: string; // 标题图标
  coverPic?: string; // 背景图
  title: string;
  subTitle?: string;
  subTitleIcon?: string;
}

// 榜单卡片 - 操作区域
export interface IRankingActionArea {
  buttonText: string;
  actionUrl: string;
}

// Display 字段类型 - 榜单卡片 (1019)
export interface IDisplayRankingListCard {
  cardID: DisplayCardID.RANKING_LIST;
  nativeScheme?: string;
  webScheme?: string;
  pushContent?: string;
  titleArea: IRankingTitleArea;
  list: IRankingListItem[];
  actionArea?: IRankingActionArea;
}

// 行情卡片 - 图表颜色信息
export interface IChartColorInfo {
  color: string;
  icon?: string;
  iconType?: string;
}

// 行情卡片 - 图表数据系列
export interface IChartSeriesData {
  name: string;
  type: "bar" | "line";
  data: number[];
  bubbleText?: string;
  bubbleUnit?: string;
  colorInfo: IChartColorInfo;
  isGradient?: number;
  isShadow?: number;
  lineWidth?: number;
  digParams?: Record<string, any>;
}

// 行情卡片 - X轴数据
export interface IChartXAxisItem {
  title: string;
  value: string;
}

// 行情卡片 - Y轴数据
export interface IChartYAxisItem {
  isInteger?: number;
  max: number;
  min: number;
  splitLine?: number;
  step?: number;
  title?: string;
  unit?: string;
}

// 行情卡片 - 图表数据
export interface IChartData {
  seriesData: IChartSeriesData[];
  xAxis: IChartXAxisItem[];
  yAxis: IChartYAxisItem[];
}

// Display 字段类型 - 行情卡片 (1015)
export interface IDisplayMarketTrendCard {
  cardID: DisplayCardID.MARKET_TREND;
  nativeScheme?: string;
  webScheme?: string;
  pushContent?: string;
  title: string;
  actionUrl?: string;
  barChart?: IChartData;
  lineChart?: IChartData;
}

// Display 字段联合类型（后续可扩展其他 cardID）
export type IDisplayCardPayload =
  | IDisplayHouseListCard
  | IDisplayButlerCard
  | IDisplayHouseSimpleCard
  | IDisplayPurchaseAbilityCard
  | IDisplayLoanCalculatorCard
  | IDisplayTaxCalculatorCard
  | IDisplayTaxCalculatorCard
  | IDisplayHousePurchasePlanCard
  | IDisplayRedemptionProcessCard
  | IDisplayRedemptionCostCard
  | IDisplayExpertCard
  | IDisplayRankingListCard
  | IDisplayMarketTrendCard
  | IDisplayHouseRecommendCard
  | IDisplayAgentCard
  | IDisplayCompactCard
  | IDisplayDynamicCard
  | IDisplayExpertChatCard
  | IDisplayQuickReplyCard
  | IDisplayFindHouseAgentCard
  | IDisplayHouseDataCard
  | IDisplayGroupExpertCard
  | IDisplayIntelligenceCard;

// Display 字段类型 - 房源推荐卡片 (1011)
export interface IDisplayHouseRecommendCard {
  cardID: DisplayCardID.HOUSE_RECOMMEND;
  nativeScheme?: string;
  webScheme?: string;
  pushContent?: string;
  houseCode: string | number;
  picList: string[];
  title: string;
  subTitle?: string;
  recommendReason?: string;
  totalPrice?: string;
  totalPriceUnit?: string;
}

// 经纪人卡片 - 消息预览
export interface IAgentMessagePreview {
  unreadCount?: number;
  unreadMsg?: string;
}

// Display 字段类型 - 经纪人卡片 (1018)
export interface IDisplayAgentCard {
  cardID: DisplayCardID.AGENT_CARD;
  nativeScheme?: string;
  webScheme?: string;
  pushContent?: string;
  avatar?: string;
  coverPic?: string;
  title: string;
  ucid?: string | number;
  tags?: string[];
  messagePreview?: IAgentMessagePreview;
}

// Display 字段类型 - 简约卡片 (1021)
export interface IDisplayCompactCard {
  cardID: DisplayCardID.COMPACT_CARD;
  nativeScheme?: string;
  webScheme?: string;
  desc?: string;
  title: string;
  picList?: string[];
  houseCodes?: Array<string | number>;
}

// Display 字段类型 - 动态卡片 (1025)
export interface IDisplayDynamicCard {
  cardID: DisplayCardID.DYNAMIC_CARD;
  nativeScheme?: string;
  webScheme?: string;
  title: string;
  subTitle?: string;
  coverPic?: string;
}

// 专家对话卡片 - 标签
export interface IExpertChatTag {
  text: string;
  bgColor?: string;
  textColor?: string;
}

// 专家对话卡片 - 特性项
export interface IExpertChatFeature {
  text: string;
  textColor?: string;
}

// 专家对话卡片 - 快捷操作
export interface IExpertChatQuickAction {
  text: string;
  textColor?: string;
  actionUrl: string;
}

// Display 字段类型 - 专家对话卡片 (1022)
export interface IDisplayExpertChatCard {
  cardID: DisplayCardID.EXPERT_CHAT_CARD;
  ucid?: number | string;
  title: string;
  bgImageUrl?: string;
  titleColor?: string;
  avatar?: string;
  tags?: IExpertChatTag[];
  features?: IExpertChatFeature[];
  quickActions?: IExpertChatQuickAction[];
}

// 快捷回复卡片 - 快捷操作
export interface IQuickReplyAction {
  text: string;
  actionUrl: string;
  textColor?: string;
}

// Display 字段类型 - 快捷回复卡片 (1023)
export interface IDisplayQuickReplyCard {
  cardID: DisplayCardID.QUICK_REPLY_CARD;
  msgContent?: string;
  bgImageUrl?: string;
  quickActions?: IQuickReplyAction[];
}
