import type { Meta, StoryObj } from "@storybook/react";
import LoanCalculatorCard from "../widgets/LoanCalculatorCard";
import { DisplayCardID } from "../types";

const meta: Meta<typeof LoanCalculatorCard> = {
  title: "Widgets/LoanCalculatorCard",
  component: LoanCalculatorCard,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const InfoPage: Story = {
  name: "输入页",
  args: {
    payload: {
      cardID: DisplayCardID.LOAN_CALCULATOR,
      cardType: "info",
      simpleCalculation: {
        title: "简单测算",
        fields: [
          {
            fieldKey: "loanAmount",
            name: "贷款金额",
            inputType: "numberInput",
            value: "200",
            unit: "万",
          },
        ],
        action: { title: "开始测算", actionUrl: "" },
      },
    } as any,
  },
};

export const ResultPage: Story = {
  name: "结果页",
  args: {
    payload: {
      cardID: DisplayCardID.LOAN_CALCULATOR,
      cardType: "result",
      calculationResult: {
        title: "计算结果",
        list: [
          {
            title: "等额本息",
            firstLevelField: { name: "每月月供", value: "10,614", unit: "元" },
            secondLevelFieldList: [
              { name: "还款总额", value: "382.1", unit: "万" },
            ],
          },
        ],
      },
    } as any,
  },
};
