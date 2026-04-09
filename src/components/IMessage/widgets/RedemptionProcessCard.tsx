import React from 'react';

import { HiChevronRight, HiDocumentText } from 'react-icons/hi2';

import { IDisplayRedemptionProcessCard } from '../types';

interface IRedemptionProcessCardProps {
  payload: IDisplayRedemptionProcessCard;
}

const RedemptionProcessCard: React.FC<IRedemptionProcessCardProps> = ({ payload }) => {
  const { status, title, data, data2 } = payload;

  // 状态 0/1: 输入/确认页
  if (status === 0 || status === 1) {
    const { bankKey, bankValue, bankBranchKey, bankBranchValue, actionBtn } = data || {};

    return (
      <div className="w-[300px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
        {/* 标题 */}
        <div className="flex items-center justify-between bg-blue-50 px-3 py-2.5">
          <div className="text-[15px] font-bold text-gray-900">{title}</div>
          <HiDocumentText className="h-6 w-6 text-blue-200" />
        </div>

        <div className="flex flex-col gap-2.5 p-3">
          {/* 银行选择 */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between rounded-lg bg-gray-50 p-2.5">
              <span className="text-[13px] font-medium text-gray-900">
                {bankKey || '房屋贷款银行'} <span className="text-red-500">*</span>
              </span>
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <span className="max-w-[140px] truncate">{bankValue || '去选择'}</span>
                <HiChevronRight className="h-3.5 w-3.5" />
              </div>
            </div>

            {(status === 1 || bankBranchKey) && (
              <div className="flex items-center justify-between rounded-lg bg-gray-50 p-2.5">
                <span className="text-[13px] font-medium text-gray-900">
                  {bankBranchKey || '支行名称'}
                </span>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <span className="max-w-[140px] truncate">{bankBranchValue || '去选择'}</span>
                  <HiChevronRight className="h-3.5 w-3.5" />
                </div>
              </div>
            )}
          </div>

          {/* 按钮 */}
          {actionBtn && (
            <button className="mt-1 w-full rounded-full bg-blue-500 py-2 text-[13px] font-bold text-white transition-colors hover:bg-blue-600">
              {actionBtn.title}
            </button>
          )}
        </div>
      </div>
    );
  }

  // 状态 2: 结果页
  if (status === 2 && data2) {
    const { time, bank, process, actionBtn, bottomText1, bottomText2 } = data2;

    return (
      <div className="w-[300px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
        {/* 标题 */}
        <div className="flex items-center justify-between bg-blue-50 px-3 py-2.5">
          <div className="text-[15px] font-bold text-gray-900">{title}</div>
          <HiDocumentText className="h-6 w-6 text-blue-200" />
        </div>

        <div className="border-b border-dashed border-gray-200 p-3 pb-2">
          {/* 顶部时间预估 */}
          <div className="mb-3 text-center">
            <div className="mb-0.5 text-[11px] text-gray-500">{time?.timeTip}</div>
            <div className="flex items-baseline justify-center gap-1">
              <span className="text-2xl font-bold text-gray-900">{time?.timeValue}</span>
              <span className="text-xs text-gray-900">{time?.timeUnit}</span>
            </div>
          </div>

          {/* 银行信息 */}
          <div className="mb-3 space-y-1 rounded-lg bg-gray-50 p-2.5 text-[11px] text-gray-600">
            <div className="flex gap-2">
              <span className="min-w-[48px] text-gray-400">{bank?.bankKey}</span>
              <span className="line-clamp-1 text-gray-900">{bank?.bankValue}</span>
            </div>
            <div className="flex gap-2">
              <span className="min-w-[48px] text-gray-400">{bank?.bankBranchKey}</span>
              <span className="line-clamp-1 text-gray-900">{bank?.bankBranchValue}</span>
            </div>
          </div>
        </div>

        {/* 流程列表 - 更紧凑 */}
        {/* 流程列表 - 更紧凑 */}
        <div className="flex flex-col gap-4 p-3">
          {process?.map((step, index) => (
            <div key={index}>
              <div className="mb-1.5 mt-0.5 text-[13px] font-bold leading-none text-gray-900">
                {step.processItemTitle}
              </div>

              {step.processItems?.map((item, idx) => (
                <div
                  key={idx}
                  className="mb-1.5 rounded-lg bg-gray-50 p-2.5 text-[11px] text-gray-600 last:mb-0"
                >
                  <div className="mb-0.5 flex justify-between">
                    <span className="font-medium text-gray-900">{item.itemKey}</span>
                  </div>
                  <div className="leading-snug text-gray-500">
                    {item.itemValue}
                    {item.itemHighlight && (
                      <span className="mx-1 font-bold text-blue-500">{item.itemHighlight}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* 底部提示 */}
        <div className="px-3 pb-3">
          <div className="mb-3 rounded-lg border border-dashed border-blue-100 bg-blue-50 p-2 text-[10px] leading-snug text-blue-400">
            {bottomText1}
            {bottomText2 && <div className="mt-1">{bottomText2}</div>}
          </div>

          {actionBtn && (
            <button className="mb-3 w-full rounded-full bg-blue-500 py-2 text-[13px] font-bold text-white transition-colors hover:bg-blue-600">
              {actionBtn.title}
            </button>
          )}

          {/* Guides */}
          {/* Guides section removed per user request */}
        </div>
      </div>
    );
  }

  return null;
};

export default RedemptionProcessCard;
