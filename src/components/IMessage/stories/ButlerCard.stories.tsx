import type { Meta, StoryObj } from "@storybook/react";
import ButlerCard from "../widgets/ButlerCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof ButlerCard> = {
  title: "Widgets/ButlerCard",
  component: ButlerCard,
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
      cardID: DisplayCardID.BUTLER_CARD,
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      title: "管家·李明德",
      subTitle: "您的专属生活服务官，为您处理合同续约、报修申请及生活缴费等一站式服务。",
      ucid: "10001",
      actionArea: {
        guideText: "添加微信，获取专属服务",
        buttonText: "添加微信",
        actionUrl: "https://example.com/add-wechat",
      },
    } as any,
  },
};
