import React, { useState } from "react";

import { HiChevronRight, HiHome } from "react-icons/hi";

import purAbilityImg from "./assets/purchase-ability.png";
import { IDisplayPurchaseAbilityCard } from "../types";

interface IPurchaseAbilityCardProps {
  payload: IDisplayPurchaseAbilityCard;
}

/**
 * 1100: 购房能力评估卡片
 * status=0: 编辑状态（显示占位符）
 * status=1: 结果状态（显示实际值）
 */
const PurchaseAbilityCard: React.FC<IPurchaseAbilityCardProps> = ({
  payload,
}) => {
  const {
    title,
    subTitle,
    status,
    fieldList,
    calculationBtn,
    addBtn,
    list,
    defaultPlanType,
    bottomText,
    questionList,
    popInfo,
  } = payload;
  const isResultStatus = String(status) === "1";

  // 房源图片加载状态管理
  const [imageError, setImageError] = useState<{ [key: string]: boolean }>({});

  // 选择的方案标签 (如含有列表数据)
  const defaultTabIndex = list
    ? Math.max(
        0,
        list.findIndex((item) => item.planType === defaultPlanType),
      )
    : 0;
  const [activeTabIndex, setActiveTabIndex] = useState(defaultTabIndex);

  // 防御性检查
  if (
    !title ||
    (!fieldList &&
      !payload.budgetRange &&
      !payload.propertyInfo &&
      !list &&
      !popInfo)
  ) {
    return null;
  }

  const finalCalculationBtn = calculationBtn || popInfo?.calculationBtn;

  const { propertyInfo } = payload;

  return (
    <div className="w-[340px] overflow-hidden rounded-md bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
      {/* 头部区域 - 蓝色渐变背景 */}
      <div
        className="relative h-[80px] overflow-hidden px-4 pt-3"
        style={{
          background:
            "linear-gradient(135deg, #E8F1FF 0%, #F2F6FF 50%, #F8FAFF 100%)",
        }}
      >
        {/* 右侧装饰图片 */}
        <img
          src={purAbilityImg}
          alt=""
          className="absolute bottom-0 right-2 h-[70px] w-auto object-contain"
        />

        {/* 标题和副标题 */}
        <div className="relative z-10">
          <h3 className="mb-1.5 text-[15px] font-bold leading-tight text-[#2563EB]">
            {title}
          </h3>
          <p className="max-w-[180px] text-[12px] leading-[1.5] text-[#6B7280]">
            {subTitle}
          </p>
        </div>
      </div>

      {/* 房源信息 (可选) */}
      {propertyInfo && propertyInfo.name && (
        <div className="px-4 pt-4">
          <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
            {imageError[`prop-${propertyInfo.houseCode}`] ||
            !propertyInfo.thumbnail ? (
              <div className="flex h-14 w-14 items-center justify-center rounded bg-gray-200">
                <HiHome className="h-6 w-6 text-gray-400" />
              </div>
            ) : (
              <img
                src={propertyInfo.thumbnail}
                alt={propertyInfo.name}
                className="h-14 w-14 rounded object-cover"
                onError={() =>
                  setImageError((prev) => ({
                    ...prev,
                    [`prop-${propertyInfo.houseCode}`]: true,
                  }))
                }
              />
            )}
            <div className="flex-1">
              <h4 className="mb-1 line-clamp-1 text-[13px] font-medium text-gray-900">
                {propertyInfo.name}
              </h4>
              <div className="flex items-baseline gap-1">
                <span className="text-[16px] font-bold text-red-500">
                  {propertyInfo.totalPrice}
                </span>
                <span className="text-[12px] text-red-500">
                  {propertyInfo.totalUnit}
                </span>
                <span className="ml-2 text-[11px] text-gray-400">
                  {propertyInfo.avgPrice}
                  {propertyInfo.avgUnit}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 字段区域 */}
      <div className="px-4 pb-4 pt-4">
        {list && list.length > 0 ? (
          <div className="flex flex-col gap-4">
            {/* Tabs */}
            <div className="flex w-full items-center gap-2 rounded-lg bg-gray-50 p-1">
              {list.map((item, idx) => {
                const isActive = activeTabIndex === idx;
                return (
                  <div
                    key={item.planType || idx}
                    className={`flex-1 cursor-pointer rounded-md py-1.5 text-center text-[13px] font-medium transition-colors ${
                      isActive
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveTabIndex(idx);
                    }}
                  >
                    {item.planType}
                  </div>
                );
              })}
            </div>

            {/* 激活的方案内容 */}
            {(() => {
              const activePlan = list[activeTabIndex];
              if (!activePlan) return null;
              return (
                <div className="flex flex-col gap-3">
                  {/* First Level */}
                  {activePlan.firstLevelFieldList?.map((field, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col items-center justify-center rounded-lg bg-[#F8FAFF] py-3"
                    >
                      <span className="mb-0.5 text-[11px] text-[#6B7280]">
                        {field.name}
                      </span>
                      <div className="flex items-baseline text-[#2563EB]">
                        <span className="text-[24px] font-bold">
                          {field.value}
                        </span>
                        {field.unit && (
                          <span className="ml-0.5 text-[14px] font-medium">
                            {field.unit}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}

                  {/* Second Level */}
                  {activePlan.secondLevelFieldList &&
                    activePlan.secondLevelFieldList.length > 0 && (
                      <div className="flex items-center justify-between px-2">
                        {activePlan.secondLevelFieldList.map((field, idx) => (
                          <div key={idx} className="flex flex-col items-center">
                            <span className="mb-1 text-[11px] text-[#9CA3AF]">
                              {field.name}
                            </span>
                            <div className="flex items-baseline text-[#1F2937]">
                              <span className="text-[16px] font-bold">
                                {field.value}
                              </span>
                              {field.unit && (
                                <span className="ml-0.5 text-[12px]">
                                  {field.unit}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                  {/* Third Level */}
                  {activePlan.thirdLevelFieldList?.map((field, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2.5"
                    >
                      <span className="text-[12px] text-[#6B7280]">
                        {field.name}
                      </span>
                      <div className="flex items-baseline text-[#1F2937]">
                        <span className="text-[14px] font-bold">
                          {field.value}
                        </span>
                        {field.unit && (
                          <span className="ml-0.5 text-[12px] font-medium text-[#4B5563]">
                            {field.unit}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}
          </div>
        ) : fieldList && fieldList.length > 0 ? (
          <div className="flex items-end">
            {fieldList?.slice(0, 2).map((field, idx) => (
              <div
                key={field.fieldKey || idx}
                className="flex flex-1 flex-col justify-end"
                style={{
                  paddingRight: idx === 0 ? "16px" : "0",
                }}
              >
                {/* 字段名称 */}
                <span className="mb-2.5 text-[12px] leading-none text-[#9CA3AF]">
                  {field.name}
                </span>

                {/* 字段值 */}
                {isResultStatus ? (
                  // 结果状态：显示实际值
                  <div className="flex items-baseline">
                    <span className="text-[22px] font-bold leading-none tracking-tight text-[#1F2937]">
                      {field.value || "-"}
                    </span>
                    {field.unit && (
                      <span className="ml-0.5 text-[15px] font-medium text-[#1F2937]">
                        {field.unit}
                      </span>
                    )}
                  </div>
                ) : (
                  // 编辑状态：显示占位符输入框样式
                  <div className="flex items-baseline border-b border-[#E5E7EB] pb-1.5">
                    {field.value ? (
                      <span className="flex-1 text-[22px] font-bold leading-none tracking-tight text-[#1F2937]">
                        {field.value}
                      </span>
                    ) : (
                      <span className="flex-1 text-[18px] leading-none text-[#93C5FD]">
                        请输入
                      </span>
                    )}
                    {field.unit && (
                      <span className="ml-1 text-[14px] text-[#4B5563]">
                        {field.unit}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : payload.budgetRange ? (
          <div className="rounded-xl bg-gray-50 p-4">
            <div className="mb-3 text-[13px] font-medium text-gray-700">
              预算范围 (万)
            </div>
            <div className="flex items-center gap-2">
              <div className="flex-1 rounded-md border border-gray-200 bg-white p-2 text-center text-[15px] font-semibold text-gray-900 shadow-sm">
                {payload.budgetRange.min || 0}
              </div>
              <div className="text-gray-400">-</div>
              <div className="flex-1 rounded-md border border-gray-200 bg-white p-2 text-center text-[15px] font-semibold text-gray-900 shadow-sm">
                {payload.budgetRange.max || 0}
              </div>
            </div>
          </div>
        ) : popInfo && !isResultStatus ? (
          <div className="flex flex-col items-center justify-center py-4">
            <div className="mb-1 text-[14px] font-medium text-gray-800">
              {popInfo.title || "输入信息"}
            </div>
            <div className="text-[12px] text-gray-500">
              点击下方按钮开始测算
            </div>
          </div>
        ) : null}
      </div>

      {/* 计算按钮 */}
      {finalCalculationBtn && (
        <div className="px-4 pb-4">
          <div
            className="flex h-[42px] w-full items-center justify-center rounded-full text-[14px] font-medium text-white"
            style={{
              background: "linear-gradient(90deg, #3B82F6 0%, #60A5FA 100%)",
            }}
          >
            {finalCalculationBtn.title}
          </div>
        </div>
      )}

      {/* 补充信息按钮 */}
      {addBtn && addBtn.title && (
        <div className="flex h-[52px] items-center justify-between border-t border-[#F3F4F6] px-4">
          <span className="text-[14px] text-[#374151]">{addBtn.title}</span>
          <HiChevronRight className="h-[18px] w-[18px] text-[#D1D5DB]" />
        </div>
      )}

      {/* 底部提示词 */}
      {bottomText && (
        <div className="px-4 pb-3">
          <p className="text-center text-[11px] text-[#9CA3AF]">{bottomText}</p>
        </div>
      )}

      {/* 常见问题 */}
      {questionList && questionList.length > 0 && (
        <div className="px-4 pb-3">
          <div className="flex flex-wrap gap-2">
            {questionList.map((q, i) => (
              <div
                key={i}
                className="rounded-full bg-blue-50 px-3 py-1.5 text-[12px] text-blue-600 transition-colors"
              >
                {q.title}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PurchaseAbilityCard;
