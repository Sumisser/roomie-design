import type { Meta, StoryObj } from "@storybook/react";
import RankingListCard from "../widgets/RankingListCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof RankingListCard> = {
  title: "Widgets/RankingListCard",
  component: RankingListCard,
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
        {
          coverPic:
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=300&q=80",
          houseCode: "BJ002",
          rank: 2,
          title: "万科翡翠书院 南北通透",
          totalPrice: "2100",
          totalPriceUnit: "万",
        },
      ],
      actionArea: {
        buttonText: "查看完整榜单 >",
        actionUrl: "https://example.com/ranking",
      },
    } as any,
  },
};
