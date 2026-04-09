import type { Meta, StoryObj } from "@storybook/react";
import HouseListCard from "../widgets/HouseListCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof HouseListCard> = {
  title: "Widgets/HouseListCard",
  component: HouseListCard,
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
    } as any,
  },
};
