import React, { useState } from "react";

import { HiChevronRight, HiHome } from "react-icons/hi2";

import { IDisplayHouseListCard } from "../types";

export interface IHouseListCardProps {
  payload: IDisplayHouseListCard;
}

const HouseListCard: React.FC<IHouseListCardProps> = ({ payload }) => {
  const { list, actionArea } = payload;
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (houseCode: string | number) => {
    setImageErrors((prev) => ({ ...prev, [houseCode]: true }));
  };

  // 防御性检查
  if (!list || list.length === 0) {
    return null;
  }

  return (
    <div className="w-[300px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
      {/* 房源列表 */}
      <div className="flex flex-col p-3 pb-0">
        {list.map((item, index) => (
          <div
            key={item.houseCode}
            className={`flex gap-3 pb-3 ${
              index !== list.length - 1 ? "mb-3 border-b border-dashed border-gray-100" : ""
            }`}
          >
            {/* 房源图片 */}
            <div className="relative h-16 w-20 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
              {imageErrors[item.houseCode] ? (
                <div className="flex h-full w-full items-center justify-center bg-gray-200">
                  <HiHome className="h-6 w-6 text-gray-400" />
                </div>
              ) : (
                <img
                  src={item.coverPic}
                  alt={item.title}
                  className="h-full w-full object-cover"
                  onError={() => handleImageError(item.houseCode)}
                />
              )}
            </div>

            {/* 房源信息 */}
            <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
              <div className="flex flex-col gap-0.5">
                {/* 标题 */}
                <div className="truncate text-[13px] font-bold text-gray-900">{item.title}</div>

                {/* 副标题 */}
                {item.subTitle && (
                  <div className="truncate text-[11px] text-gray-500">{item.subTitle}</div>
                )}
              </div>

              {/* 总价 */}
              <div className="flex items-baseline gap-0.5">
                <span className="text-[15px] font-bold text-[#F43F3F]">{item.totalPrice}</span>
                {item.totalPriceUnit && (
                  <span className="text-[11px] font-medium text-[#F43F3F]">
                    {item.totalPriceUnit}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 查看全部按钮 */}
      {actionArea && (
        <div className="px-3 pb-3 pt-1">
          <button className="flex w-full cursor-default items-center justify-center gap-1 rounded-full border border-gray-200 bg-white py-2 text-[12px] font-bold text-gray-700">
            <span>{actionArea.buttonText}</span>
            <HiChevronRight className="h-3 w-3 text-gray-400" />
          </button>
        </div>
      )}
    </div>
  );
};

export default HouseListCard;
