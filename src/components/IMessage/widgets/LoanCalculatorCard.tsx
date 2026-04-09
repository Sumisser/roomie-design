import React, { useState } from "react";

import { HiChevronDown } from "react-icons/hi";

import aiCalcImg from "./assets/ai-calc.png";
import loanResultHeaderImg from "./assets/loan-result-decoration.png";
import { IDisplayLoanCalculatorCard, ILoanField } from "../types";

interface ILoanCalculatorCardProps {
  payload: IDisplayLoanCalculatorCard;
}

/**
 * 1101: 贷款计算器卡片
 * 支持两种模式：
 * - cardType='info': 显示简单测算和智能测算两个Tab
 * - cardType='result': 显示计算结果（等额本息/等额本金）
 */
const LoanCalculatorCard: React.FC<ILoanCalculatorCardProps> = ({ payload }) => {
  const { defaultInfoType, simpleCalculation, aiCalculation, calculationResult, questionList } =
    payload;

  // Tab切换状态
  const [activeTab, setActiveTab] = useState<"simple" | "ai">(defaultInfoType || "simple");
  const [activeResultTab, setActiveResultTab] = useState(
    calculationResult?.defaultType || calculationResult?.list?.[0]?.value || "DENG_E_BEN_XI",
  );

  // 如果有计算结果数据，优先显示结果页 (兼容 cardType="info // result" 这种情况)
  if (calculationResult) {
    return (
      <ResultView
        result={calculationResult}
        activeTab={activeResultTab}
        onTabChange={setActiveResultTab}
        questionList={questionList}
      />
    );
  }

  // 如果是信息页（测算类型选择）
  return (
    <div className="w-[340px] overflow-hidden rounded-md bg-white shadow-md">
      {/* Tab切换区域 */}
      <div className="flex items-center gap-3 border-b border-gray-100 bg-white px-4 py-3">
        {/* 简单测算 Tab */}
        {simpleCalculation && (
          <button
            onClick={() => setActiveTab("simple")}
            className={`relative px-1 py-1.5 text-[15px] font-semibold transition-all ${
              activeTab === "simple" ? "text-gray-900" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            {simpleCalculation.title}
            {activeTab === "simple" && (
              <div className="absolute -bottom-3 left-0 right-0 h-0.5 bg-gray-900" />
            )}
          </button>
        )}

        {/* 智能测算 Tab */}
        {aiCalculation && (
          <button
            onClick={() => setActiveTab("ai")}
            className={`relative flex items-center gap-1.5 px-1 py-1.5 text-[15px] font-semibold transition-all ${
              activeTab === "ai" ? "text-gray-900" : "text-gray-400 hover:text-gray-600"
            }`}
          >
            <span>{aiCalculation.title}</span>
            <span className="rounded-sm bg-blue-500 px-1.5 py-0.5 text-[10px] font-bold leading-none text-white">
              AI
            </span>
            {activeTab === "ai" && (
              <div className="absolute -bottom-3 left-0 right-0 h-0.5 bg-gray-900" />
            )}
          </button>
        )}
      </div>

      {/* 内容区域 */}
      <div className="px-4 pb-4 pt-3">
        {activeTab === "simple" && simpleCalculation && (
          <SimpleCalculationView data={simpleCalculation} />
        )}
        {activeTab === "ai" && aiCalculation && <AiCalculationView data={aiCalculation} />}
      </div>
    </div>
  );
};

/**
 * 简单测算视图
 */
const SimpleCalculationView: React.FC<{
  data: IDisplayLoanCalculatorCard["simpleCalculation"];
}> = ({ data }) => {
  // 状态管理：每个字段的值
  const [fieldValues, setFieldValues] = useState<Record<string, string>>(() => {
    if (!data) return {};
    const initialValues: Record<string, string> = {};
    data.fields.forEach((field) => {
      if (field.value) {
        initialValues[field.fieldKey] = field.value;
      }
    });
    return initialValues;
  });

  // 子字段值管理
  const [subFieldValues, setSubFieldValues] = useState<Record<string, string>>({});

  if (!data) return null;

  // 更新字段值
  const handleFieldChange = (fieldKey: string, value: string) => {
    setFieldValues((prev) => ({
      ...prev,
      [fieldKey]: value,
    }));
  };

  // 更新子字段值
  const handleSubFieldChange = (fieldKey: string, value: string) => {
    setSubFieldValues((prev) => ({
      ...prev,
      [fieldKey]: value,
    }));
  };

  return (
    <div className="space-y-3.5">
      {data.fields.map((field, idx) => {
        const currentValue = fieldValues[field.fieldKey] || field.value || "";

        // Radio类型（单选按钮）
        if (field.inputType === "radio") {
          return (
            <div key={field.fieldKey || idx}>
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-1">
                  <span className="text-[13px] font-medium text-gray-900">
                    {field.name}
                    {field.required && <span className="ml-0.5 text-red-500">*</span>}
                  </span>
                  {field.tip && (
                    <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gray-100 text-[9px] text-gray-400">
                      ?
                    </span>
                  )}
                </div>
                <div className="flex gap-1.5">
                  {field.options?.map((option) => {
                    const isSelected = option.value === currentValue;
                    return (
                      <button
                        key={option.value}
                        onClick={() => handleFieldChange(field.fieldKey, option.value)}
                        className={`rounded-full px-3 py-1 text-[12px] font-medium transition-all ${
                          isSelected
                            ? "bg-gray-900 text-white"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
              {field.tip && (
                <p className="mb-2 text-[11px] leading-relaxed text-gray-400">{field.tip}</p>
              )}

              {/* 如果选中的选项有子字段（如商业贷款/公积金输入框） */}
              {field.options?.map((option) => {
                if (option.value === currentValue) {
                  const subFields: ILoanField[] = [];
                  if (option.businessField) subFields.push(option.businessField);
                  if (option.providentField) subFields.push(option.providentField);

                  if (subFields.length > 0) {
                    return (
                      <div key={`${option.value}-sub`} className="mt-3 grid grid-cols-2 gap-3">
                        {subFields.map((subField, subIdx) => {
                          const subFieldValue =
                            subFieldValues[subField.fieldKey] || subField.value || "";
                          return (
                            <div key={subField.fieldKey || subIdx} className="flex flex-col">
                              <div className="mb-1.5 text-[11px] text-gray-500">
                                {subField.name}
                              </div>
                              <div className="flex items-baseline">
                                <input
                                  type="text"
                                  placeholder="请输入"
                                  value={subFieldValue}
                                  onChange={(e) =>
                                    handleSubFieldChange(subField.fieldKey, e.target.value)
                                  }
                                  className="w-full bg-transparent text-[18px] font-bold text-gray-900 outline-none placeholder:text-gray-300"
                                />
                                {subField.unit && (
                                  <span className="ml-1 text-[13px] text-gray-900">
                                    {subField.unit}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  }
                }
                return null;
              })}
            </div>
          );
        }

        // Select类型（下拉选择）
        if (field.inputType === "select" || field.inputType === "numberSelect") {
          return (
            <div key={field.fieldKey || idx}>
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-medium text-gray-900">
                  {field.name}
                  {field.required && <span className="ml-0.5 text-red-500">*</span>}
                </span>
                <div className="relative">
                  <select
                    value={currentValue}
                    onChange={(e) => handleFieldChange(field.fieldKey, e.target.value)}
                    className="cursor-pointer appearance-none bg-transparent pr-6 text-[13px] font-medium text-gray-900 outline-none"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <HiChevronDown className="pointer-events-none absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
                </div>
              </div>
            </div>
          );
        }

        // NumberInput类型（数字输入）
        if (field.inputType === "numberInput") {
          return (
            <div key={field.fieldKey || idx}>
              <div className="mb-1.5 text-[11px] text-gray-500">{field.name}</div>
              <div className="flex items-baseline">
                <input
                  type="text"
                  placeholder="请输入"
                  value={currentValue}
                  onChange={(e) => handleFieldChange(field.fieldKey, e.target.value)}
                  className="w-full bg-transparent text-[18px] font-bold text-gray-900 outline-none placeholder:text-gray-300"
                />
                {field.unit && <span className="ml-1 text-[13px] text-gray-900">{field.unit}</span>}
              </div>
            </div>
          );
        }

        return null;
      })}

      {/* 开始测算按钮 */}
      {data.action && (
        <button className="mt-4 w-full rounded-full bg-blue-500 py-2.5 text-[14px] font-medium text-white shadow-md shadow-blue-500/20 transition-all">
          {data.action.title}
        </button>
      )}
    </div>
  );
};

/**
 * 智能测算视图
 */
const AiCalculationView: React.FC<{ data: IDisplayLoanCalculatorCard["aiCalculation"] }> = ({
  data,
}) => {
  if (!data) return null;

  return (
    <div className="flex flex-col items-center justify-center space-y-4 py-6">
      {/* 插图 */}
      <img src={aiCalcImg} alt="智能测算" className="h-24 w-24 object-contain" />

      {/* 描述文字 */}
      <div className="text-center">
        <p className="text-[13px] leading-relaxed text-gray-600">{data.desc}</p>
      </div>

      {/* 填写信息按钮 */}
      {data.action && (
        <button className="w-full rounded-full bg-blue-500 py-2.5 text-[14px] font-medium text-white shadow-md shadow-blue-500/20">
          {data.action.title}
        </button>
      )}
    </div>
  );
};

/**
 * 计算结果视图
 */
const ResultView: React.FC<{
  result: IDisplayLoanCalculatorCard["calculationResult"];
  activeTab: string;
  onTabChange: (tab: string) => void;
  questionList?: IDisplayLoanCalculatorCard["questionList"];
}> = ({ result, activeTab, onTabChange, questionList }) => {
  if (!result || !result.list) return null;

  const currentItem = result.list.find((item) => item.value === activeTab) || result.list[0];

  if (!currentItem) return null;

  return (
    <div className="w-[340px] overflow-hidden rounded-md bg-white shadow-md">
      {/* 头部：标题和背景图 */}
      <div
        className="relative overflow-hidden px-4 pb-0 pt-4"
        style={{
          background: "linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)",
        }}
      >
        {/* 背景装饰图 */}
        <img
          src={loanResultHeaderImg}
          alt=""
          className="absolute bottom-0 right-0 h-20 w-auto object-contain opacity-80"
        />

        {/* 标题 */}
        <h3 className="relative z-10 text-[15px] font-bold text-gray-900">{result.title}</h3>

        {/* 副标题 */}
        {result.subTitle && (
          <p className="relative z-10 mt-1 max-w-[220px] text-[11px] leading-relaxed text-gray-500">
            {result.subTitle}
          </p>
        )}

        {/* Tab切换区域 */}
        <div className="relative z-10 mt-6 flex items-end px-3">
          {result.list?.map((item) => {
            const isActive = item.value === activeTab;
            return (
              <button
                key={item.value}
                onClick={(e) => {
                  e.stopPropagation();
                  onTabChange(item.value);
                }}
                className={`group relative min-w-[96px] px-2 py-2.5 text-[13px] font-bold tracking-wide transition-colors duration-200 ${
                  isActive ? "z-10 text-blue-600" : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {isActive && (
                  <>
                    {/* 主体背景 */}
                    <div className="absolute inset-0 rounded-t-[12px] bg-white shadow-[0_-1px_2px_rgba(0,0,0,0.03)]" />

                    {/* 左侧反向圆角连接 */}
                    <div className="absolute -left-[12px] bottom-0 h-[12px] w-[12px] overflow-hidden">
                      <div className="absolute bottom-0 right-0 h-[24px] w-[24px] rounded-full shadow-[12px_12px_0_0_#ffffff]" />
                    </div>

                    {/* 右侧反向圆角连接 */}
                    <div className="absolute -right-[12px] bottom-0 h-[12px] w-[12px] overflow-hidden">
                      <div className="absolute bottom-0 left-0 h-[24px] w-[24px] rounded-full shadow-[-12px_12px_0_0_#ffffff]" />
                    </div>

                    {/* 底部遮挡条 */}
                    <div className="absolute -bottom-0.5 left-0 right-0 h-1 bg-white" />
                  </>
                )}
                {/* 文本内容 */}
                <span className="relative z-20">{item.title}</span>

                {/* 未选中态的悬浮提示条 */}
                {!isActive && (
                  <div className="absolute bottom-2 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-gray-300 opacity-0 transition-all duration-300 group-hover:w-4 group-hover:opacity-100" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 内容区域 */}
      <div className="bg-white px-4 py-4">
        {/* 第一级字段：每月月供 */}
        <div className="mb-4">
          <div className="mb-1.5 text-[12px] text-gray-400">{currentItem.firstLevelField.name}</div>
          <div className="flex items-baseline">
            <span className="text-[32px] font-bold leading-none tracking-tight text-gray-900">
              {currentItem.firstLevelField.value}
            </span>
            {currentItem.firstLevelField.unit && (
              <span className="ml-1 text-[14px] font-medium text-gray-600">
                {currentItem.firstLevelField.unit}
              </span>
            )}
          </div>

          {/* 额外信息（如月供变化） */}
          {currentItem.firstLevelField.extraInfo && (
            <div className="mt-1.5 flex items-center gap-1 text-[11px]">
              <span className="text-gray-400">{currentItem.firstLevelField.extraInfo.tip}</span>
              <span
                style={{
                  color:
                    Number(currentItem.firstLevelField.extraInfo.value) >= 0
                      ? "#10B981"
                      : "#EF4444",
                }}
                className="font-semibold"
              >
                {Number(currentItem.firstLevelField.extraInfo.value) >= 0 ? "+" : ""}
                {currentItem.firstLevelField.extraInfo.value}
              </span>
            </div>
          )}
        </div>

        {/* 第二级字段：还款总额、利息总额 */}
        <div className="flex items-center gap-5 border-t border-gray-100 pt-4">
          {currentItem.secondLevelFieldList.map((field, idx) => (
            <div key={field.fieldKey || idx} className="flex-1">
              <div className="mb-1 text-[11px] text-gray-400">{field.name}</div>
              <div className="flex items-baseline">
                <span className="text-[18px] font-bold text-gray-900">{field.value}</span>
                {field.unit && (
                  <span className="ml-0.5 text-[12px] text-gray-600">{field.unit}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 按钮区域 */}
        <div className="mt-4 flex gap-2.5">
          {result.reCalculationBtn && (
            <button className="flex-1 rounded-full border border-gray-200 bg-white py-2 text-[13px] font-medium text-gray-700 transition-all hover:bg-gray-50">
              {result.reCalculationBtn.title}
            </button>
          )}
          {result.detailBtn && (
            <button className="flex-1 rounded-full bg-blue-500 py-2 text-[13px] font-medium text-white shadow-sm">
              {result.detailBtn.title}
            </button>
          )}
        </div>

        {/* 底部补充信息按钮 */}
        {result.bottomBtn && (
          <button className="mt-3 flex w-full items-center justify-between rounded-full bg-gray-50 px-4 py-2.5">
            <span className="text-[12px] text-gray-700">{result.bottomBtn.title}</span>
            <svg
              className="h-3.5 w-3.5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}

        {/* 相关问题列表 (questionList) */}
        {questionList && questionList.length > 0 && (
          <div className="mt-5 border-t border-gray-100 pt-4">
            <div className="mb-3 flex items-center gap-2">
              <div className="h-3 w-1 rounded-full bg-blue-500" />
              <span className="text-[13px] font-bold text-gray-900">相关问题</span>
            </div>
            <div className="space-y-2">
              {questionList.map((q, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between rounded-lg bg-gray-50/50 p-2.5 transition-colors hover:bg-gray-50"
                >
                  <span className="line-clamp-1 text-[12px] text-gray-600">{q.title}</span>
                  <HiChevronDown className="h-3.5 w-3.5 -rotate-90 text-gray-300" />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LoanCalculatorCard;
