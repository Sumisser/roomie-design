import type { Meta, StoryObj } from "@storybook/react";
import IMessage from "..";
import { DisplayCardID } from "../types";

const meta: Meta<typeof IMessage> = {
  title: "Components/IMessage/House",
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
// 房源推荐卡片 (1011)
// ============================================
export const HouseRecommend_Standard: Story = {
  name: "房源推荐 - 标准",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.HOUSE_RECOMMEND,
        houseCode: "BJ123456",
        title: "龙湖春江郦城 · 望月",
        subTitle: "3室2厅 · 89㎡ · 南北通透",
        recommendReason:
          "近地铁口，高楼层视野无遮挡，精装修带地暖中央空调。业主急售，价格可谈。",
        totalPrice: "285",
        totalPriceUnit: "万",
        picList: [
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80",
          "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=400&q=80",
        ],
      }),
      msgPayload: "{}",
    },
  },
};

export const HouseRecommend_LongReason: Story = {
  name: "房源推荐 - 超长文案",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.HOUSE_RECOMMEND,
        houseCode: "BJ123456",
        title: "这是展示一个非常非常非常长的小区名字和房源标题的情况",
        subTitle: "5室2厅 · 289㎡ · 豪华装修 · 南北通透 · 满五唯一 · 随时看房",
        recommendReason: "这是一段非常长的推荐理由。".repeat(10),
        totalPrice: "1285",
        totalPriceUnit: "万",
        picList: [
          "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80",
        ],
      }),
      msgPayload: "{}",
    },
  },
};

export const HouseRecommend_NoPic: Story = {
  name: "房源推荐 - 无图",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.HOUSE_RECOMMEND,
        houseCode: "BJ123456",
        title: "无图片示例",
        subTitle: "2室1厅 · 60㎡",
        recommendReason: "虽然没有图片，但房源真的很不错。",
        totalPrice: "5000",
        totalPriceUnit: "元/月",
        picList: [],
      }),
      msgPayload: "{}",
    },
  },
};

// ============================================
// 房源列表卡片 (1012)
// ============================================
export const HouseList: Story = {
  name: "房源列表卡片",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.HOUSE_LIST,
        list: [
          {
            title: "中海御山华府 精装大三居",
            subTitle: "3室2厅 | 126㎡ | 中楼层",
            totalPrice: "1580",
            totalPriceUnit: "万",
            houseCode: "BJ001",
            coverPic:
              "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=300&q=80",
          },
          {
            title: "万科翡翠书院 南北通透",
            subTitle: "4室2厅 | 145㎡ | 高楼层",
            totalPrice: "2100",
            totalPriceUnit: "万",
            houseCode: "BJ002",
            coverPic:
              "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=300&q=80",
          },
        ],
        actionArea: {
          buttonText: "查看全部 15 套房源 >",
          actionUrl: "https://example.com/list",
        },
      }),
      msgPayload: "{}",
    },
  },
};

// ============================================
// 房源简单卡片 (1020)
// ============================================
export const HouseSimple: Story = {
  name: "房源简单卡片",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.HOUSE_SIMPLE,
        houseCode: "BJ123456",
        title: "中海御山华府 · 精装大三居",
        totalPrice: "12500",
        totalPriceUnit: "元/月",
        coverPic:
          "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=300&q=80",
      }),
      msgPayload: "{}",
    },
  },
};

// ============================================
// 榜单卡片 (1019)
// ============================================
export const RankingList: Story = {
  name: "榜单卡片",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.RANKING_LIST,
        titleArea: {
          coverPic:
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=600&q=80",
          title: "望京热门房源榜",
          subTitle: "本周最受欢迎的优质房源",
        },
        list: [
          {
            coverPic:
              "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=300&q=80",
            houseCode: "BJ001",
            rank: 1,
            title: "融科橄榄城 精装三居",
            totalPrice: "1580",
            totalPriceUnit: "万",
          },
        ],
        actionArea: {
          buttonText: "查看完整榜单 >",
          actionUrl: "https://example.com/ranking",
        },
      }),
      msgPayload: "{}",
    },
  },
};

// ============================================
// 房源数据分享卡片 (2)
// ============================================
export const HouseData: Story = {
  name: "房源数据分享卡片",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.HOUSE_DATA_CARD,
        uiModel: {
          imageUrl:
            "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80",
          title: "远洋万和城 精装二居",
          subTitle: "2室1厅 · 95㎡ · 东向",
          price: "1250",
          rentPriceUnit: "万",
          houseCode: "BJ9999",
        },
      }),
      msgPayload: "{}",
    },
  },
};
