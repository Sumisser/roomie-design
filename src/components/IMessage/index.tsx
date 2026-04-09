import React from "react";

import { BsInfoCircle } from "react-icons/bs";

import { ErrorBoundary } from "./ErrorBoundary";

import AgentCard from "./widgets/AgentCard";
import BuildingCard from "./widgets/BuildingCard";
import ButlerCard from "./widgets/ButlerCard";
import CommunityAlert from "./widgets/CommunityAlert";
import CommunityCard from "./widgets/CommunityCard";
import CompactCard from "./widgets/CompactCard";
import DynamicCard from "./widgets/DynamicCard";
import ExpertChatCard from "./widgets/ExpertChatCard";
import ExpertServiceCard from "./widgets/ExpertServiceCard";
import FindHouseAgentCard from "./widgets/FindHouseAgentCard";
import GroupExpertCard from "./widgets/GroupExpertCard";
import HouseDataCard from "./widgets/HouseDataCard";
import HouseListCard from "./widgets/HouseListCard";
import HousePurchasePlanCard from "./widgets/HousePurchasePlanCard";
import HouseRecommendCard from "./widgets/HouseRecommendCard";
import HouseSimpleCard from "./widgets/HouseSimpleCard";
import IntelligenceCard from "./widgets/IntelligenceCard";
import LoanCalculatorCard from "./widgets/LoanCalculatorCard";
import MarketTrendCard from "./widgets/MarketTrendCard";
import PurchaseAbilityCard from "./widgets/PurchaseAbilityCard";
import QuickReplyCard from "./widgets/QuickReplyCard";
import RankingListCard from "./widgets/RankingListCard";
import RedemptionCostCard from "./widgets/RedemptionCostCard";
import RedemptionProcessCard from "./widgets/RedemptionProcessCard";
import TaxCalculatorCard from "./widgets/TaxCalculatorCard";
import {
  AiAssistantCard,
  BusinessAlertCard,
  CharacterizedHintCard,
  DecorationCard,
  GeneralDynamicCard,
  GroupInvitationCard,
  HotSaleCard,
  HouseCard,
  HtmlMessage,
  MenuCard,
  MultiImageCard,
  OpenDayCard,
  RecommendationCard,
  RichTextCard,
  SimpleLinkCard,
  SystemHintCard,
  UniversalCard,
} from "./Widgets";
import {
  BeiKeImMsgType,
  DisplayCardID,
  IAiAssistantPayload,
  IBuildingCardPayload,
  IBusinessAlertPayload,
  ICharacterizedHintPayload,
  ICommunityAlertPayload,
  ICommunityCardPayload,
  IDecorationCardPayload,
  IDisplayCardPayload,
  IGeneralDynamicCardPayload,
  IGroupInvitationPayload,
  IHotSaleCardPayload,
  IHouseCardPayload,
  IMenuCardPayload,
  IMultiImageCardPayload,
  IOpenDayCardPayload,
  IRecommendationCardPayload,
  IRichTextCardPayload,
  ISimpleLinkCardPayload,
  ISystemHintPayload,
  IUniversalCardPayload,
} from "./types";

// 导出类型供外部使用
export { BeiKeImMsgType } from "./types";

// 贝壳IM消息类型名称映射
const IM_MSG_TYPE_MAP: Record<number, string> = {
  [-1]: "文本消息",
  [-2]: "图片消息",
  [-3]: "短语音消息",
  [-6]: "文件消息",
  [-7]: "系统提示消息",
  [-8]: "短视频消息",
  [-9]: "地理位置消息",
  [-10]: "批量消息",
  105: "自动回复消息",
  109: "GIF表情包消息",
  120: "富文本消息",
  121: "新富文本消息",
  122: "群邀请卡片消息",
  123: "红包卡片消息",
  124: "角色化提示消息",
  125: "通用静态图文卡片消息",
  126: "语音通话消息",
  128: "视频通话消息",
  129: "视频群聊通话消息",
  211: "公众号图集消息",
  310: "公众号卡片消息",
  320: "公众号私密卡片消息",
  330: "通用动态卡片消息",
  331: "通用静态卡片消息",
  804: "AI智能提示消息",
  1: "房源卡片消息",
  2: "在线带看卡片消息",
  3: "如视看房卡片消息",
  5: "看房日程卡片消息",
  6: "新房楼盘卡片消息",
  7: "小区卡片消息",
  8: "功能号消息",
  99: "链接卡片消息",
  111: "小程序消息",
};

// 优化的 IM 消息错误降级 UI
const MessageErrorFallback: React.FC<{ error?: Error | null }> = ({
  error,
}) => {
  return (
    <div
      role="status"
      className="flex w-[280px] items-center gap-3 overflow-hidden rounded-xl border border-amber-100 bg-amber-50/20 p-4 shadow-sm"
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-100/50 text-amber-500 shadow-inner">
        <BsInfoCircle className="h-4 w-4" />
      </div>

      <div className="min-w-0 flex-1">
        <h4 className="text-[13px] font-medium text-amber-900/70">
          该消息展示异常
        </h4>
        {error && (
          <p className="mt-1 max-w-xs break-all text-[10px] text-amber-600/50 opacity-80">
            {error.message}
          </p>
        )}
      </div>
    </div>
  );
};

// 贝壳IM消息主组件
const BeiKeImView: React.FC<{
  beiKeImCommonMsg?: {
    imMsgType: number;
    msgPayload: string;
    msgAttr?: string;
    parsedMsgContent?: string;
    pcRedirectUrl?: string;
  };
}> = ({ beiKeImCommonMsg }) => {
  if (!beiKeImCommonMsg) {
    return (
      <div className="w-fit overflow-hidden whitespace-pre-wrap break-words break-all rounded-md px-3 py-2 text-[#3D3D3D]">
        [IM消息]
      </div>
    );
  }

  const { imMsgType, msgPayload, pcRedirectUrl } = beiKeImCommonMsg;

  // 尝试解析 parsedMsgContent 字段（330/331 类型可能存在数据在 msgPayload 的情况）
  let parsedDisplay: IDisplayCardPayload | null = null;
  try {
    const parsedMsgContentStr = beiKeImCommonMsg.parsedMsgContent;
    // 如果 parsedMsgContent 为空且是 330/331 类型，尝试从 msgPayload 解析
    let contentToParse = parsedMsgContentStr;
    if (
      !contentToParse &&
      (Number(imMsgType) === 330 ||
        Number(imMsgType) === 331 ||
        Number(imMsgType) === 601)
    ) {
      contentToParse = msgPayload;
    }

    if (contentToParse) {
      const parsed =
        typeof contentToParse === "string"
          ? JSON.parse(contentToParse)
          : contentToParse;

      // 优先取 content 子字段（实际消息 msgPayload 结构为 { desc, content: "{cardID, uiModel}" }），
      // content 本身可能是 JSON 字符串，需要再次解析；若无 content 则兜底使用 parsed 本身
      const rawContent = parsed.content ?? parsed;
      const target =
        typeof rawContent === "string" ? JSON.parse(rawContent) : rawContent;

      // 如果存在 uiModel，将其属性展平到顶层，以兼容 TaxCalculatorCard 等组件的 props 结构
      if (target.uiModel) {
        const flattenedDisplay = { ...target, ...target.uiModel };
        // 进一步尝试展平 uiModel.data (存在于某些购房能力/税费计算卡片中)
        if (target.uiModel.data) {
          try {
            const innerData =
              typeof target.uiModel.data === "string"
                ? JSON.parse(target.uiModel.data)
                : target.uiModel.data;
            if (innerData && typeof innerData === "object") {
              Object.assign(flattenedDisplay, innerData);
            }
          } catch {
            // innerData 解析失败忽略
          }
        }
        // 只有存在 cardID 时才认为是有效的 display 卡片数据
        if (flattenedDisplay.cardID) {
          parsedDisplay = flattenedDisplay;
        }
      } else if (target.cardID) {
        // 直接包含 cardID 的情况
        parsedDisplay = target;
      }
    }
  } catch {
    // 解析失败忽略
  }

  const renderContent = () => {
    // 如果有 parsedMsgContent 字段且 cardID 匹配，优先使用 display 卡片
    if (parsedDisplay && parsedDisplay.cardID) {
      switch (Number(parsedDisplay.cardID)) {
        case DisplayCardID.HOUSE_RECOMMEND:
          return <HouseRecommendCard payload={parsedDisplay as any} />;
        case DisplayCardID.HOUSE_LIST:
          return <HouseListCard payload={parsedDisplay as any} />;
        case DisplayCardID.BUTLER_CARD:
          return <ButlerCard payload={parsedDisplay as any} />;
        case DisplayCardID.AGENT_CARD:
          return <AgentCard payload={parsedDisplay as any} />;
        case DisplayCardID.HOUSE_SIMPLE:
          return <HouseSimpleCard payload={parsedDisplay as any} />;
        case DisplayCardID.COMPACT_CARD:
          return <CompactCard payload={parsedDisplay as any} />;
        case DisplayCardID.DYNAMIC_CARD:
          return <DynamicCard payload={parsedDisplay as any} />;
        case DisplayCardID.PURCHASE_ABILITY:
          return <PurchaseAbilityCard payload={parsedDisplay as any} />;
        case DisplayCardID.EXPERT_CHAT_CARD:
          return <ExpertChatCard payload={parsedDisplay as any} />;
        case DisplayCardID.QUICK_REPLY_CARD:
          return <QuickReplyCard payload={parsedDisplay as any} />;
        case DisplayCardID.LOAN_CALCULATOR:
          return <LoanCalculatorCard payload={parsedDisplay as any} />;
        case DisplayCardID.TAX_CALCULATOR:
          return <TaxCalculatorCard payload={parsedDisplay as any} />;
        case DisplayCardID.HOUSE_PURCHASE_PLAN:
          return <HousePurchasePlanCard payload={parsedDisplay as any} />;
        case DisplayCardID.REDEMPTION_PROCESS:
          return <RedemptionProcessCard payload={parsedDisplay as any} />;
        case DisplayCardID.REDEMPTION_COST:
          return <RedemptionCostCard payload={parsedDisplay as any} />;
        case DisplayCardID.EXPERT_CARD:
          return <ExpertServiceCard payload={parsedDisplay as any} />;
        case DisplayCardID.RANKING_LIST:
          return <RankingListCard payload={parsedDisplay as any} />;
        case DisplayCardID.MARKET_TREND:
          return <MarketTrendCard payload={parsedDisplay as any} />;
        case DisplayCardID.FIND_HOUSE_AGENT_CARD:
          return <FindHouseAgentCard payload={parsedDisplay as any} />;
        case DisplayCardID.HOUSE_DATA_CARD:
          return <HouseDataCard payload={parsedDisplay as any} />;
        case DisplayCardID.GROUP_EXPERT_CARD:
          return <GroupExpertCard payload={parsedDisplay as any} />;
        case DisplayCardID.INTELLIGENCE_CARD:
          return <IntelligenceCard payload={parsedDisplay as any} />;
        default:
          // 未知的 cardID，继续使用默认逻辑
          break;
      }
    }

    // 尝试解析 msgPayload
    let parsedPayload: unknown = null;
    try {
      parsedPayload = JSON.parse(msgPayload);
    } catch {
      // 解析失败不立即返回，部分类型（如120）是纯字符串
      console.warn("JSON parse failed for msgType:", imMsgType);
    }

    // 如果解析失败且不是纯文本类型，提示错误
    if (
      !parsedPayload &&
      Number(imMsgType) !== BeiKeImMsgType.RICH_TEXT_HTML &&
      Number(imMsgType) !== 120
    ) {
      return (
        <div className="w-fit overflow-hidden whitespace-pre-wrap break-words break-all rounded-md px-3 py-2 text-[#3D3D3D]">
          [IM消息解析失败]
        </div>
      );
    }

    // 根据 imMsgType 渲染不同类型的消息（转换为数字确保匹配）
    switch (Number(imMsgType)) {
      case BeiKeImMsgType.HOUSE_CARD:
      case BeiKeImMsgType.HOUSE_CARD_V2:
      case BeiKeImMsgType.HOUSE_CARD_V3:
        return <HouseCard payload={parsedPayload as IHouseCardPayload} />;

      case BeiKeImMsgType.OPEN_DAY_CARD:
        return <OpenDayCard payload={parsedPayload as IOpenDayCardPayload} />;

      case BeiKeImMsgType.BUILDING_CARD:
        return <BuildingCard payload={parsedPayload as IBuildingCardPayload} />;

      case BeiKeImMsgType.COMMUNITY_CARD:
        return (
          <CommunityCard payload={parsedPayload as ICommunityCardPayload} />
        );

      case BeiKeImMsgType.COMMUNITY_ALERT:
        return (
          <CommunityAlert payload={parsedPayload as ICommunityAlertPayload} />
        );

      case BeiKeImMsgType.HOT_SALE_CARD:
        return <HotSaleCard payload={parsedPayload as IHotSaleCardPayload} />;

      case BeiKeImMsgType.RICH_TEXT_HTML:
      case 120: // 120 类型可能是直接字符串也可能是JSON
        return (
          <HtmlMessage
            payload={
              typeof msgPayload === "string"
                ? msgPayload
                : JSON.stringify(msgPayload)
            }
          />
        );

      case BeiKeImMsgType.MENU_CARD:
        // content 字段需要解析，但 121 的 payload 本身即包含 content (string), desc, menus
        return <MenuCard payload={parsedPayload as IMenuCardPayload} />;

      case BeiKeImMsgType.GROUP_INVITATION:
        return (
          <GroupInvitationCard
            payload={parsedPayload as IGroupInvitationPayload}
          />
        );

      case BeiKeImMsgType.DECORATION_CARD:
        return (
          <DecorationCard payload={parsedPayload as IDecorationCardPayload} />
        );

      case BeiKeImMsgType.RECOMMENDATION_CARD:
        return (
          <RecommendationCard
            payload={parsedPayload as IRecommendationCardPayload}
          />
        );

      case BeiKeImMsgType.BUSINESS_ALERT:
        return (
          <BusinessAlertCard payload={parsedPayload as IBusinessAlertPayload} />
        );

      case BeiKeImMsgType.AI_ASSISTANT:
        return (
          <AiAssistantCard payload={parsedPayload as IAiAssistantPayload} />
        );

      case BeiKeImMsgType.MULTI_IMAGE_CARD:
        return (
          <MultiImageCard payload={parsedPayload as IMultiImageCardPayload} />
        );

      case BeiKeImMsgType.RICH_TEXT_CARD:
        return <RichTextCard payload={parsedPayload as IRichTextCardPayload} />;

      case BeiKeImMsgType.SIMPLE_LINK_CARD:
        return (
          <SimpleLinkCard payload={parsedPayload as ISimpleLinkCardPayload} />
        );

      case BeiKeImMsgType.GENERAL_DYNAMIC_CARD:
        return (
          <GeneralDynamicCard
            payload={parsedPayload as IGeneralDynamicCardPayload}
          />
        );

      case BeiKeImMsgType.UNIVERSAL_CARD:
        return (
          <UniversalCard payload={parsedPayload as IUniversalCardPayload} />
        );

      case BeiKeImMsgType.SYSTEM_HINT:
        return <SystemHintCard payload={parsedPayload as ISystemHintPayload} />;

      case BeiKeImMsgType.CHARACTERIZED_HINT:
        return (
          <CharacterizedHintCard
            payload={parsedPayload as ICharacterizedHintPayload}
          />
        );

      default:
        const typeName = IM_MSG_TYPE_MAP[Number(imMsgType)];
        if (typeName) {
          return (
            <div className="w-fit overflow-hidden whitespace-pre-wrap break-words break-all rounded-md px-3 py-2 text-[#3D3D3D]">
              [{typeName}]
            </div>
          );
        }
        return (
          <div className="w-fit overflow-hidden whitespace-pre-wrap break-words break-all rounded-md px-3 py-2 text-[#3D3D3D]">
            [未知IM消息类型: {imMsgType}]
          </div>
        );
    }
  };
  const content = renderContent();

  return (
    <ErrorBoundary fallback={<MessageErrorFallback />}>
      {pcRedirectUrl ? (
        <div
          className="cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            window.open(pcRedirectUrl, "_blank");
          }}
        >
          {content}
        </div>
      ) : (
        content
      )}
    </ErrorBoundary>
  );
};

export default BeiKeImView;

export * from "./types";
