import React, { useState } from "react";

import { HiHome } from "react-icons/hi";

import { IDisplayHouseSimpleCard } from "../types";

interface IHouseSimpleCardProps {
  payload: IDisplayHouseSimpleCard;
}

/**
 * 1020: 房源卡片（简单文本 -> 视觉卡片）
 * 展示房源图片、标题、价格及房源ID
 */
const HouseSimpleCard: React.FC<IHouseSimpleCardProps> = ({ payload }) => {
  const { title, coverPic, totalPrice, totalPriceUnit, houseCode } = payload;
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative flex w-[280px] cursor-default items-start gap-3 overflow-hidden rounded-xl bg-white p-3 shadow-sm">
      {/* 房源图片 */}
      <div className="relative h-[68px] w-[90px] flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
        {imageError || !coverPic ? (
          <div className="flex h-full w-full items-center justify-center text-gray-300">
            <HiHome className="h-6 w-6" />
          </div>
        ) : (
          <img
            src={coverPic}
            alt={title}
            className="h-full w-full object-cover"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      {/* 右侧信息 */}
      <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
        <div className="space-y-1">
          {/* 标题 */}
          <h3 className="line-clamp-2 text-[14px] font-medium leading-tight text-gray-900">
            {title}
          </h3>

          {/* 价格信息 */}
          <div className="flex items-baseline gap-0.5 text-[#F93920]">
            <span className="text-[16px] font-bold leading-none">{totalPrice}</span>
            <span className="text-[12px] font-medium">{totalPriceUnit}</span>
          </div>
        </div>

        {/* 房源Code (展示在底部) */}
        {houseCode && (
          <div className="mt-1 flex items-center">
            <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500">
              ID: {houseCode}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default HouseSimpleCard;
