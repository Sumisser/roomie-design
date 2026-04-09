import React, { useState } from "react";

import { HiHome } from "react-icons/hi";

import { IDisplayHouseRecommendCard } from "../types";

interface IHouseRecommendCardProps {
  payload: IDisplayHouseRecommendCard;
}

/**
 * 1011: 房源推荐卡片
 * 展示房源图片、标题、副标题、推荐理由和价格
 */
const HouseRecommendCard: React.FC<IHouseRecommendCardProps> = ({ payload }) => {
  const { title, subTitle, recommendReason, totalPrice, totalPriceUnit, picList } = payload;

  // 图片加载错误状态
  const [imageErrors, setImageErrors] = useState<{ [key: number]: boolean }>({});

  // 防御性检查：title 和 subTitle 都为空时不渲染
  if (!title && !subTitle) {
    return null;
  }

  // 展示用标题：优先使用 title，为空则使用 subTitle 兜底
  const displayTitle = title || subTitle;

  const hasPrice = totalPrice && totalPrice !== "0-0" && totalPrice !== "0";
  const hasPics = picList && picList.length > 0;

  // 最多显示3张图片
  const displayPics = hasPics ? picList.slice(0, 3) : [];

  return (
    <div className="w-[340px] overflow-hidden rounded-md bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
      {/* 图片展示区域 - 同时展示多张图片 */}
      <div className="flex gap-1 p-2">
        {displayPics.length > 0 ? (
          displayPics.map((pic, idx) => (
            <div
              key={idx}
              className="relative h-[100px] flex-1 overflow-hidden rounded-lg bg-gray-100"
            >
              {imageErrors[idx] ? (
                <div className="flex h-full w-full items-center justify-center bg-gray-100">
                  <HiHome className="h-6 w-6 text-gray-300" />
                </div>
              ) : (
                <img
                  src={pic}
                  alt={`${displayTitle} - ${idx + 1}`}
                  className="h-full w-full object-cover"
                  onError={() => setImageErrors((prev) => ({ ...prev, [idx]: true }))}
                />
              )}
            </div>
          ))
        ) : (
          <div className="flex h-[100px] w-full items-center justify-center rounded-lg bg-gray-100">
            <HiHome className="h-8 w-8 text-gray-300" />
          </div>
        )}
      </div>

      {/* 内容区域 */}
      <div className="px-4 pb-4 pt-2">
        {/* 标题行 */}
        <div className="mb-2 flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 flex-1 text-[15px] font-bold leading-tight text-gray-900">
            {displayTitle}
          </h3>
          {hasPrice && (
            <div className="flex flex-shrink-0 items-baseline">
              <span className="text-[18px] font-bold text-[#FF5722]">{totalPrice}</span>
              {totalPriceUnit && (
                <span className="ml-0.5 text-[12px] text-[#FF5722]">{totalPriceUnit}</span>
              )}
            </div>
          )}
        </div>

        {/* 副标题：当 title 存在且 subTitle 不同时才显示，避免重复 */}
        {subTitle && title && (
          <p className="mb-2 line-clamp-1 text-[12px] text-gray-500">{subTitle}</p>
        )}

        {/* 推荐理由 */}
        {recommendReason && (
          <div className="rounded-lg bg-gray-50 px-3 py-2">
            <p className="line-clamp-2 text-[12px] leading-relaxed text-gray-600">
              {recommendReason}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default HouseRecommendCard;
