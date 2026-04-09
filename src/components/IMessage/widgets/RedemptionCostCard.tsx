import React from "react";

import { IDisplayRedemptionCostCard } from "../types";

interface IRedemptionCostCardProps {
  payload: IDisplayRedemptionCostCard;
}

const RedemptionCostCard: React.FC<IRedemptionCostCardProps> = ({ payload }) => {
  const { status, title, subtitle, data, data2 } = payload;

  // Refined Status 0/1 based on screenshot 1
  // Screenshot 1 shows: Blue header bg, White inner card with input, Blue button at bottom.
  if (status === 0 || status === 1) {
    const { keyTitle, keyValue, unit, actionBtn } = data || {};
    return (
      <div className="relative w-[300px] overflow-hidden rounded-md bg-blue-50">
        {/* Decor element top right */}
        <div className="absolute right-0 top-0">
          {/* Placeholder for the blue folder/chart icon */}
          <div className="h-20 w-20 rotate-12 transform rounded-bl-full bg-blue-200 opacity-50" />
        </div>

        <div className="px-5 pb-3 pt-5">
          <div className="text-lg font-bold text-blue-900">{title}</div>
        </div>

        <div className="px-3 pb-3">
          <div className="flex flex-col items-center gap-3 rounded-2xl bg-white p-6 shadow-sm">
            <div className="text-sm text-gray-400">{keyTitle}</div>
            <div className="flex w-full items-baseline justify-center gap-1 border-b border-dashed border-gray-100 py-2">
              {keyValue ? (
                <span className="text-4xl font-bold text-gray-900">{keyValue}</span>
              ) : (
                <span className="text-3xl font-bold text-gray-200">请输入</span>
              )}
              <span className="text-base font-bold text-gray-900">{unit}</span>
            </div>

            {actionBtn && (
              <button className="mt-2 w-full rounded-full bg-blue-500 py-2.5 font-bold text-white shadow-md shadow-blue-200">
                {actionBtn.title}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Status 2: Result State
  if (status === 2 && data2) {
    const { resultValue, tips, bottomText, actionBtn } = data2;

    return (
      <div className="relative w-[300px] overflow-hidden rounded-md bg-blue-50">
        <div className="absolute right-0 top-0">
          <div className="h-20 w-20 rotate-12 transform rounded-bl-full bg-blue-200 opacity-50" />
        </div>

        <div className="px-5 pb-2 pt-5">
          <div className="text-lg font-bold text-blue-900">{title}</div>
          {subtitle && <div className="mt-0.5 text-xs text-blue-400">所需金额: {subtitle}</div>}
        </div>

        <div className="px-2 pb-2">
          <div className="relative rounded-2xl bg-white p-4 shadow-sm">
            {/* Result Values */}
            <div className="flex items-center justify-between border-b-2 border-dashed border-gray-100 px-2 py-2 pb-5">
              <div className="flex flex-1 flex-col items-center gap-1">
                <span className="text-xs text-gray-400">{resultValue.leftKeyTitle}</span>
                <span className="text-2xl font-bold text-gray-900">{resultValue.leftKeyValue}</span>
              </div>
              <div className="relative flex flex-1 flex-col items-center gap-1">
                {/* Vertical Divider */}
                <div className="absolute bottom-2 left-0 top-2 w-[1px] bg-gray-100" />
                <span className="text-xs text-gray-400">{resultValue.rightKeyTitle}</span>
                <span className="text-2xl font-bold text-gray-900">
                  {resultValue.rightKeyValue}
                </span>
              </div>
            </div>

            {/* Tips List */}
            <div className="mt-4 flex flex-col gap-2.5 px-1">
              {tips.map((tip, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 text-[11px] leading-relaxed text-gray-500"
                >
                  <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-gray-400" />
                  <span>
                    {tip.text.split(tip.highlight || "").map((part, partIdx, arr) => (
                      <React.Fragment key={partIdx}>
                        {part}
                        {partIdx < arr.length - 1 && (
                          <span className="text-blue-500 underline decoration-blue-500">
                            {tip.highlight}
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </span>
                </div>
              ))}
            </div>

            {/* Disclaimer */}
            <div className="mt-4 origin-left scale-90 transform text-[10px] leading-tight text-gray-300">
              {bottomText}
            </div>
          </div>

          {/* Action Button */}
          {actionBtn && (
            <div className="mb-2 mt-3 px-2">
              <button className="w-full rounded-full bg-blue-500 py-2.5 font-bold text-white shadow-md shadow-blue-200">
                {actionBtn.title}
              </button>
            </div>
          )}
        </div>

        {/* Decorative semicircle bottom center? No, plain edge in screenshot */}
      </div>
    );
  }

  return null;
};

export default RedemptionCostCard;
