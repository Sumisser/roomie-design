import type { Meta, StoryObj } from "@storybook/react";
import IMessage from "..";
import { DisplayCardID } from "../types";

const meta: Meta<typeof IMessage> = {
  title: "Components/IMessage/Insight",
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
// 行情卡片 (1015)
// ============================================
export const MarketTrend: Story = {
  name: "行情卡片",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.MARKET_TREND,
        title: "望京商圈行情",
        barChart: {
          seriesData: [
            {
              name: "看房人数",
              data: [120, 150, 180, 200, 220, 250],
              bubbleText: "250",
              bubbleUnit: "人",
            },
          ],
          xAxis: [
            { title: "1月" },
            { title: "2月" },
            { title: "3月" },
            { title: "4月" },
            { title: "5月" },
            { title: "6月" },
          ],
        },
      }),
      msgPayload: "{}",
    },
  },
};

// ============================================
// 情报卡片 (2005)
// ============================================
export const Intelligence: Story = {
  name: "情报卡片",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.INTELLIGENCE_CARD,
        uiModel: {
          topDesc: "为您搜集了以下情报",
          intelligenceInfo: [
            {
              resblockName: "融科橄榄城",
              houseCard: {
                houseDesc: "这套房源性价比极高",
                price: "1280",
                priceUnit: "万",
              },
            },
          ],
        },
      }),
      msgPayload: "{}",
    },
  },
};

// ============================================
// 动态卡片 (1025)
// ============================================
export const DynamicCard: Story = {
  name: "动态卡片",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.DYNAMIC_CARD,
        title: "新房源上线提醒",
        subTitle: "您关注的区域有新房源了",
        coverPic:
          "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80",
      }),
      msgPayload: "{}",
    },
  },
};
