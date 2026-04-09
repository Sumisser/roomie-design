import type { Meta, StoryObj } from "@storybook/react";
import HouseRecommendCard from "../widgets/HouseRecommendCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof HouseRecommendCard> = {
  title: "Widgets/HouseRecommendCard",
  component: HouseRecommendCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Standard: Story = {
  args: {
    payload: {
      cardID: DisplayCardID.HOUSE_RECOMMEND,
      houseCode: "BJ123456",
      title: "龙湖春江郦城 · 望月",
      subTitle: "3室2厅 · 89㎡ · 南北通透",
      recommendReason: "近地铁口，高楼层视野无遮挡，精装修带地暖中央空调。业主急售，价格可谈。",
      totalPrice: "285",
      totalPriceUnit: "万",
      picList: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=400&q=80",
      ],
    } as any,
  },
};

export const LongText: Story = {
  args: {
    payload: {
      cardID: DisplayCardID.HOUSE_RECOMMEND,
      houseCode: "BJ123456",
      title: "这是一个超级长的小区名字和标题示例展示换行效果",
      subTitle: "5室2厅 · 289㎡ · 豪华装修 · 南北通透",
      recommendReason: "这是一段非常长的推荐理由。".repeat(5),
      totalPrice: "1285",
      totalPriceUnit: "万",
      picList: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=400&q=80",
      ],
    } as any,
  },
};
