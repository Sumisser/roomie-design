import type { Meta, StoryObj } from "@storybook/react";
import IMessage from "..";
import { DisplayCardID } from "../types";

const meta: Meta<typeof IMessage> = {
  title: "Components/IMessage/Person",
  component: IMessage,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const createPayload = (data: Record<string, unknown>) => JSON.stringify(data);

// ============================================
// 管家卡片 (1017)
// ============================================
export const Butler: Story = {
  name: "管家卡片",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.BUTLER_CARD,
        avatar:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
        title: "管家·李明德",
        subTitle: "您的专属生活服务官",
        actionArea: { buttonText: "添加微信", actionUrl: "" },
      }),
      msgPayload: "{}",
    },
  },
};

// ============================================
// 经纪人卡片 (1018)
// ============================================
export const Agent_Standard: Story = {
  name: "经纪人 - 标准",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.AGENT_CARD,
        avatar:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
        title: "张晓薇",
        tags: ["入行5年+", "租房专家"],
        messagePreview: { unreadCount: 3, unreadMsg: "您好，方便今天看房吗？" },
      }),
      msgPayload: "{}",
    },
  },
};

export const Agent_ManyTags: Story = {
  name: "经纪人 - 多标签",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.AGENT_CARD,
        avatar:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
        title: "王经理",
        tags: [
          "入行10年",
          "金牌管家",
          "响应极快",
          "服务周到",
          "诚信经营",
          "专业第一",
        ],
        messagePreview: { unreadCount: 0, unreadMsg: "期待为您服务" },
      }),
      msgPayload: "{}",
    },
  },
};

// ============================================
// 专家对话卡片 (1022)
// ============================================
export const ExpertChat: Story = {
  name: "专家对话卡片",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.EXPERT_CHAT_CARD,
        title: "购房咨询师·王丽",
        avatar:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
        bgImageUrl:
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80",
        features: [{ text: "精通望京、国贸区域" }],
        quickActions: [{ text: "帮我评估购房能力" }],
      }),
      msgPayload: "{}",
    },
  },
};
