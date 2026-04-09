import type { Meta, StoryObj } from "@storybook/react";
import MarketTrendCard from "../widgets/MarketTrendCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof MarketTrendCard> = {
  title: "Widgets/MarketTrendCard",
  component: MarketTrendCard,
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
    } as any,
  },
};
