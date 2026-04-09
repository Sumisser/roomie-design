import React, { useState } from "react";

import { HiPhotograph } from "react-icons/hi";

import { IDisplayDynamicCard } from "../types";

interface IDynamicCardProps {
  payload: IDisplayDynamicCard;
}

/**
 * 1025: 动态卡片
 * 展示动态内容，包含封面图、标题标签和副标题描述
 */
const DynamicCard: React.FC<IDynamicCardProps> = ({ payload }) => {
  const { title, subTitle, coverPic } = payload;

  // 图片加载错误状态
  const [imageError, setImageError] = useState(false);

  // 防御性检查
  if (!title && !subTitle) {
    return null;
  }

  return (
    <div className="w-[280px] overflow-hidden rounded-md bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
      {/* 封面图区域 */}
      <div className="relative h-[180px] w-full bg-gray-100">
        {imageError || !coverPic ? (
          <div className="flex h-full w-full items-center justify-center bg-gray-100">
            <HiPhotograph className="h-12 w-12 text-gray-300" />
          </div>
        ) : (
          <img
            src={coverPic}
            alt={title}
            className="h-full w-full object-cover"
            onError={() => setImageError(true)}
          />
        )}

        {/* 动态标签 - 左上角 */}
        <div className="absolute left-3 top-3">
          <div className="rounded-full bg-white px-3 py-1 shadow-md">
            <span className="text-[12px] font-medium text-gray-700">动态</span>
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="p-4">
        <p className="line-clamp-2 text-[14px] leading-relaxed text-gray-800">
          {subTitle || title}
        </p>
      </div>
    </div>
  );
};

export default DynamicCard;
