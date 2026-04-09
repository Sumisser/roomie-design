import type { Meta, StoryObj } from "@storybook/react";
import PurchaseAbilityCard from "../widgets/PurchaseAbilityCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof PurchaseAbilityCard> = {
  title: "Widgets/PurchaseAbilityCard",
  component: PurchaseAbilityCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ResultStatus: Story = {
  name: "结果状态",
  args: {
    payload: {
      cardID: DisplayCardID.PURCHASE_ABILITY,
      title: "购房能力评估",
      subTitle: "根据您的收入和负债情况，为您评估购房能力",
      status: "1",
      list: [
        {
          planType: "商业贷款",
          firstLevelFieldList: [
            {
              fieldKey: "budget",
              name: "可承受总价",
              value: "350",
              unit: "万",
            },
          ],
          secondLevelFieldList: [
            { fieldKey: "down", name: "首付", value: "105", unit: "万" },
            { fieldKey: "loan", name: "贷款", value: "245", unit: "万" },
          ],
        },
      ],
    } as any,
  },
};
