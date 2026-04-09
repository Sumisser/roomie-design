import type { Meta, StoryObj } from "@storybook/react";
import IntelligenceCard from "../widgets/IntelligenceCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof IntelligenceCard> = {
  title: "Widgets/IntelligenceCard",
  component: IntelligenceCard,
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
      cardID: DisplayCardID.INTELLIGENCE_CARD,
      uiModel: {
        topDesc: "为您搜集了以下情报",
        intelligenceInfo: [
          {
            resblockName: "融科橄榄城",
            houseCard: {
              houseDesc: "这套房源性价比极高，低于市场价10%",
              price: "1280",
              priceUnit: "万",
            },
          },
        ],
      },
    } as any,
  },
};
