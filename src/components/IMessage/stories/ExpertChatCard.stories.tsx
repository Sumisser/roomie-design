import type { Meta, StoryObj } from "@storybook/react";
import ExpertChatCard from "../widgets/ExpertChatCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof ExpertChatCard> = {
  title: "Widgets/ExpertChatCard",
  component: ExpertChatCard,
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
      cardID: DisplayCardID.EXPERT_CHAT_CARD,
      title: "购房咨询师·王丽",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      bgImageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80",
      features: [
        { text: "精通望京、国贸区域" },
        { text: "8年从业经验" }
      ],
      quickActions: [
        { text: "帮我评估购房能力", actionUrl: "" },
        { text: "帮我匹配合适房源", actionUrl: "" }
      ],
    } as any,
  },
};
