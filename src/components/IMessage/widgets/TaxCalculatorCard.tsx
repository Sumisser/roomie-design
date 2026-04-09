import React, { useState } from "react";

import { HiHome, HiPlus } from "react-icons/hi";

import taxCalcImg from "./assets/taxCalc.png";
import { IDisplayTaxCalculatorCard } from "../types";

interface ITaxCalculatorCardProps {
  payload: IDisplayTaxCalculatorCard;
}

/**
 * 1102: 税费计算卡片
 * style=0: 空状态（显示选择目标房源）
 * style=1: 房源状态（显示房源信息 + 开始测算按钮）
 * style=2: 详情状态（显示完整税费明细）
 */
const TaxCalculatorCard: React.FC<ITaxCalculatorCardProps> = ({ payload }) => {
  const { style, header, propertyInfo, sections, actions, disclaimer } =
    payload;
  const styleNum = String(style);

  // 房源图片加载状态管理
  const [imageError, setImageError] = useState<{ [key: string]: boolean }>({});

  // 防御性检查
  if (!header || !actions) {
    return null;
  }

  return (
    <div className="w-[340px] overflow-hidden rounded-md bg-white shadow-md">
      {/* 头部区域 */}
      <div
        className="relative h-[88px] overflow-hidden px-4 pt-4"
        style={{
          background: "linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)",
        }}
      >
        {/* 右侧装饰图 */}
        <img
          src={taxCalcImg}
          alt=""
          className="absolute bottom-0 right-3 h-[70px] w-auto object-contain"
        />

        {/* 标题和副标题 */}
        <div className="relative z-10">
          <h3 className="mb-1 text-[16px] font-bold text-gray-900">
            {header.title}
          </h3>
          <p className="max-w-[200px] text-[11px] leading-relaxed text-gray-500">
            {header.subtitle}
          </p>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="bg-white px-4 pb-4 pt-4">
        {/* Style 0: 空状态 - 选择目标房源 */}
        {styleNum === "0" && (
          <div className="flex flex-col items-center justify-center py-6">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
              <HiPlus className="h-6 w-6 text-gray-400" />
            </div>
            <span className="text-[14px] font-medium text-gray-700">
              选择目标房源
            </span>
          </div>
        )}

        {/* Style 1: 房源状态 - 显示房源卡片 / 预算范围 */}
        {styleNum === "1" && (
          <>
            {propertyInfo && propertyInfo.name ? (
              <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-3">
                {imageError[`style1-${propertyInfo.houseCode}`] ? (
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
                        [`style1-${propertyInfo.houseCode}`]: true,
                      }))
                    }
                  />
                )}
                <div className="flex-1">
                  <h4 className="mb-1 text-[13px] font-medium text-gray-900">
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
                <button className="text-[12px] text-blue-500">切换房源</button>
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
            ) : null}
          </>
        )}

        {/* Style 2: 详情状态 - 显示完整信息 */}
        {styleNum === "2" && (
          <>
            {/* 房源信息 */}
            {/* 房源信息 / 预算范围 */}
            {propertyInfo && propertyInfo.name ? (
              <div className="mb-4 flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="mb-1 text-[14px] font-bold text-gray-900">
                    {propertyInfo.name}
                  </h4>
                  <div className="flex items-baseline gap-1">
                    <span className="text-[20px] font-bold text-gray-900">
                      {propertyInfo.totalPrice}
                    </span>
                    <span className="text-[14px] text-gray-900">
                      {propertyInfo.totalUnit}
                    </span>
                    <span className="ml-2 text-[12px] text-gray-400">
                      {propertyInfo.avgPrice}
                      {propertyInfo.avgUnit}
                    </span>
                  </div>
                </div>
                {imageError[`style2-${propertyInfo.houseCode}`] ? (
                  <div className="flex h-16 w-16 items-center justify-center rounded bg-gray-200">
                    <HiHome className="h-7 w-7 text-gray-400" />
                  </div>
                ) : (
                  <img
                    src={propertyInfo.thumbnail}
                    alt={propertyInfo.name}
                    className="h-16 w-16 rounded object-cover"
                    onError={() =>
                      setImageError((prev) => ({
                        ...prev,
                        [`style2-${propertyInfo.houseCode}`]: true,
                      }))
                    }
                  />
                )}
              </div>
            ) : payload.budgetRange ? (
              <div className="mb-4 rounded-xl bg-gray-50 p-4">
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
            ) : null}

            {/* 税费明细区域 */}
            {sections?.map((section, idx) => (
              <div
                key={section.key}
                className={`${idx > 0 ? "mt-4" : ""} rounded-lg bg-gray-50 p-3`}
              >
                {/* 区域标题和总额 */}
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-[13px] font-medium text-gray-900">
                    {section.tip}
                  </span>
                  <div className="flex items-baseline gap-0.5">
                    <span className="text-[18px] font-bold text-gray-900">
                      {section.value}
                    </span>
                    <span className="text-[13px] text-gray-600">
                      {section.unit}
                    </span>
                  </div>
                </div>

                {/* 费用明细项 */}
                <div className="space-y-2.5">
                  {section.items.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center justify-between"
                    >
                      <span className="text-[12px] text-gray-600">
                        {item.tip}
                      </span>
                      <div className="flex items-baseline gap-0.5">
                        <span className="text-[14px] font-semibold text-gray-900">
                          {item.value ?? 0}
                        </span>
                        <span className="text-[12px] text-gray-600">
                          {item.unit}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </>
        )}
      </div>

      {/* 按钮区域 */}
      <div className="bg-white px-4 pb-4">
        {/* Style 2 详情状态：显示两个按钮 */}
        {styleNum === "2" && actions.secondaryButton ? (
          <div className="flex gap-2.5">
            <button className="flex-1 rounded-full border border-gray-200 bg-white py-2.5 text-[13px] font-medium text-gray-700 transition-all hover:bg-gray-50">
              {actions.secondaryButton.text}
            </button>
            <button className="flex-1 rounded-full bg-blue-500 py-2.5 text-[13px] font-medium text-white shadow-sm">
              {actions.primaryButton?.text}
            </button>
          </div>
        ) : (
          /* Style 0/1 状态：只显示主按钮 */
          actions.primaryButton && (
            <button className="w-full rounded-full bg-blue-500 py-2.5 text-[14px] font-medium text-white shadow-md shadow-blue-500/20">
              {actions.primaryButton.text}
            </button>
          )
        )}
      </div>

      {/* 免责声明（仅 style=2 时显示） */}
      {styleNum === "2" && disclaimer && (
        <div className="border-t border-gray-100 bg-gray-50 px-4 py-3">
          <p className="text-[11px] leading-relaxed text-gray-400">
            {disclaimer}
          </p>
        </div>
      )}
    </div>
  );
};

export default TaxCalculatorCard;
