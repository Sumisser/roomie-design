import type { Meta, StoryObj } from "@storybook/react";
import IMessage from "..";
import { DisplayCardID } from "../types";

const meta: Meta<typeof IMessage> = {
  title: "Components/IMessage/Calculator",
  component: IMessage,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const createPayload = (data: Record<string, unknown>) => JSON.stringify(data);

// ============================================
// 购房能力评估卡片 (1100)
// ============================================
export const PurchaseAbility: Story = {
  name: "购房能力评估",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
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
      }),
      msgPayload: "{}",
    },
  },
};

// ============================================
// 贷款计算器 (1101)
// ============================================
export const LoanCalculator_Info: Story = {
  name: "贷款计算器 - 输入页",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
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
      }),
      msgPayload: "{}",
    },
  },
};

export const LoanCalculator_Result: Story = {
  name: "贷款计算器 - 结果页",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.LOAN_CALCULATOR,
        cardType: "result",
        calculationResult: {
          title: "计算结果",
          list: [
            {
              title: "等额本息",
              firstLevelField: {
                name: "每月月供",
                value: "10,614",
                unit: "元",
              },
              secondLevelFieldList: [
                { name: "还款总额", value: "382.1", unit: "万" },
              ],
            },
          ],
        },
      }),
      msgPayload: "{}",
    },
  },
};

// ============================================
// 税费计算卡片 (1102)
// ============================================
export const TaxCalculator: Story = {
  name: "税费计算卡片",
  args: {
    beiKeImCommonMsg: {
      imMsgType: 330,
      parsedMsgContent: createPayload({
        cardID: DisplayCardID.TAX_CALCULATOR,
        style: "2",
        header: { title: "购房税费计算", subtitle: "预估项" },
        propertyInfo: {
          name: "中海御山华府",
          totalPrice: "1580",
          totalUnit: "万",
        },
        sections: [
          {
            key: "tax",
            tip: "契税",
            value: "15.8",
            unit: "万",
            items: [{ key: "deed", tip: "契税", value: "15.8", unit: "万" }],
          },
        ],
        actions: { primaryButton: { text: "查看明细" } },
      }),
      msgPayload: "{}",
    },
  },
};
