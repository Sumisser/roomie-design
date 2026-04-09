import type { Meta, StoryObj } from "@storybook/react";
import HouseDataCard from "../widgets/HouseDataCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof HouseDataCard> = {
  title: "Widgets/HouseDataCard",
  component: HouseDataCard,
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
    } as any,
  },
};
