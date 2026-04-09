import React, { useState } from 'react';

import { HiHome, HiInformationCircle, HiPencil, HiPlus } from 'react-icons/hi';

import housePlanImg from '@/assets/images/housePlanCalc.png';

import { IDisplayHousePurchasePlanCard } from '../types';

interface IHousePurchasePlanCardProps {
  payload: IDisplayHousePurchasePlanCard;
}

/**
 * 1103: 购房成本规划卡片
 * style=0: 空状态（选择目标房源 + 添加个人信息）
 * style=1: 填写信息状态（显示房源 + 个人信息摘要 + 修改按钮）
 * style=2: 结果状态（显示完整计算结果）
 */
const HousePurchasePlanCard: React.FC<IHousePurchasePlanCardProps> = ({ payload }) => {
  const { style, header, propertyInfo, summary, warningTip, sections, actions, disclaimer } =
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
        className="relative h-[100px] overflow-hidden px-4 pt-4"
        style={{
          background: 'linear-gradient(135deg, #DBEAFE 0%, #EFF6FF 100%)',
        }}
      >
        {/* 右侧装饰图 */}
        <img
          src={housePlanImg}
          alt=""
          className="absolute bottom-0 right-3 h-[80px] w-auto object-contain"
        />

        {/* 标题和副标题 */}
        <div className="relative z-10">
          <h3 className="mb-1.5 text-[16px] font-bold text-blue-600">{header.title}</h3>
          <p className="max-w-[220px] text-[11px] leading-relaxed text-gray-500">
            {header.subtitle}
          </p>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="bg-white px-4 pb-4 pt-4">
        {/* Style 0: 空状态 */}
        {styleNum === '0' && (
          <>
            {/* 选择目标房源 */}
            <div className="mb-3 flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 py-6">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                <HiPlus className="h-6 w-6 text-gray-400" />
              </div>
              <span className="text-[14px] font-medium text-gray-700">选择目标房源</span>
            </div>

            {/* 添加个人信息 */}
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-gray-300 py-6">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gray-100">
                <HiPlus className="h-6 w-6 text-gray-400" />
              </div>
              <span className="text-[14px] font-medium text-gray-700">添加个人信息</span>
            </div>
          </>
        )}

        {/* Style 1: 填写信息状态 */}
        {styleNum === '1' && propertyInfo && (
          <>
            {/* 房源卡片 */}
            <div className="mb-3 flex items-center gap-3 rounded-lg bg-gray-50 p-3">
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
                <h4 className="mb-1 text-[13px] font-medium text-gray-900">{propertyInfo.name}</h4>
                <div className="flex items-baseline gap-1">
                  <span className="text-[16px] font-bold text-red-500">
                    {propertyInfo.totalPrice}
                  </span>
                  <span className="text-[12px] text-red-500">{propertyInfo.totalUnit}</span>
                  <span className="ml-2 text-[11px] text-gray-400">
                    {propertyInfo.avgPrice}
                    {propertyInfo.avgUnit}
                  </span>
                </div>
              </div>
              <button className="text-[12px] text-blue-500">切换房源</button>
            </div>

            {/* 个人信息摘要 */}
            <div className="rounded-lg bg-gray-50 p-3">
              <div className="mb-2.5 flex items-center justify-between">
                <span className="text-[13px] font-medium text-gray-900">个人信息</span>
                <button className="flex items-center gap-1 text-[12px] text-blue-500">
                  <HiPencil className="h-3.5 w-3.5" />
                  <span>修改</span>
                </button>
              </div>
              <p className="text-[12px] leading-relaxed text-gray-600">
                3万5月收入 | 32岁 | 首付200万 | 贷款30年 | 公积金60月 | 首套房
              </p>
            </div>
          </>
        )}

        {/* Style 2: 结果状态 */}
        {styleNum === '2' && (
          <>
            {/* 房源信息 */}
            {propertyInfo && (
              <div className="mb-4 flex items-center justify-between">
                <div className="flex-1">
                  <h4 className="mb-1 text-[14px] font-bold text-gray-900">{propertyInfo.name}</h4>
                  <div className="flex items-baseline gap-1">
                    <span className="text-[20px] font-bold text-gray-900">
                      {propertyInfo.totalPrice}
                    </span>
                    <span className="text-[14px] text-gray-900">{propertyInfo.totalUnit}</span>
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
            )}

            {/* 汇总信息 */}
            {summary && (
              <div className="mb-4 text-center">
                <p className="mb-2 text-[13px] text-gray-600">{summary.tip}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-[32px] font-bold text-gray-900">{summary.value}</span>
                  <span className="text-[16px] font-medium text-gray-600">{summary.unit}</span>
                </div>
              </div>
            )}

            {/* 警告提示 */}
            {warningTip && (
              <div className="mb-4 flex gap-2 rounded-lg bg-red-50/50 p-3">
                <HiInformationCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-red-400" />
                <p className="text-[12px] leading-relaxed text-red-500/80">{warningTip}</p>
              </div>
            )}

            {/* 明细信息 */}
            {sections && sections.length > 0 && (
              <div className="mb-4 grid grid-cols-2 gap-3 rounded-lg border border-dashed border-gray-300 p-3">
                {sections.map((section, idx) => (
                  <div key={section.key || idx} className="text-center">
                    <p className="mb-1.5 text-[11px] text-gray-500">{section.tip}</p>
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-[18px] font-bold text-gray-900">{section.value}</span>
                      {section.unit && (
                        <span className="text-[12px] text-gray-600">{section.unit}</span>
                      )}
                    </div>
                    {section.richText && (
                      <span
                        className="mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium"
                        style={{
                          color: section.richText.textColor,
                          backgroundColor: section.richText.bgColor,
                        }}
                      >
                        {section.richText.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* 按钮区域 */}
      <div className="bg-white px-4 pb-4">
        {/* Style 2: 显示两个按钮 */}
        {styleNum === '2' && actions.detailButton ? (
          <div className="flex gap-2.5">
            <button className="flex-1 rounded-full border border-gray-200 bg-white py-2.5 text-[13px] font-medium text-gray-700">
              {actions.primaryButton?.text}
            </button>
            <button className="flex-1 rounded-full bg-blue-500 py-2.5 text-[13px] font-medium text-white shadow-sm">
              {actions.detailButton.text}
            </button>
          </div>
        ) : (
          /* Style 0/1: 只显示主按钮 */
          actions.primaryButton && (
            <button className="w-full rounded-full bg-blue-500 py-2.5 text-[14px] font-medium text-white shadow-md shadow-blue-500/20">
              {actions.primaryButton.text}
            </button>
          )
        )}
      </div>

      {/* 免责声明 */}
      {styleNum === '2' && disclaimer && (
        <div className="border-t border-gray-100 bg-gray-50 px-4 py-3">
          <p className="text-[11px] leading-relaxed text-gray-400">{disclaimer}</p>
        </div>
      )}
    </div>
  );
};

export default HousePurchasePlanCard;
