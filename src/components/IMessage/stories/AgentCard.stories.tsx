import type { Meta, StoryObj } from "@storybook/react";
import AgentCard from "../widgets/AgentCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof AgentCard> = {
  title: "Widgets/AgentCard",
  component: AgentCard,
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
      cardID: DisplayCardID.AGENT_CARD,
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      title: "张晓薇",
      tags: ["入行5年+", "租房专家", "响应及时"],
      messagePreview: {
        unreadCount: 3,
        unreadMsg: "您好，方便今天出来看房吗？",
      },
    } as any,
  },
};

export const ManyTags: Story = {
  args: {
    payload: {
      cardID: DisplayCardID.AGENT_CARD,
      avatar:
        "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      title: "王经理",
      tags: ["入行10年", "金牌管家", "响应极快", "服务周到", "诚信经营", "专业第一"],
    } as any,
  },
};
