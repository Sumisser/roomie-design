import React, { useState } from 'react';

import { HiHome } from 'react-icons/hi';

import { IDisplayCompactCard } from '../types';

interface ICompactCardProps {
  payload: IDisplayCompactCard;
}

// 图片 CDN 前缀
const CDN_PREFIX = 'https://ke-image.ljcdn.com';

/**
 * 1021: 简约卡片
 * 精简展示带图片标题的卡片，多图时左侧错位堆叠
 */
const CompactCard: React.FC<ICompactCardProps> = ({ payload }) => {
  const { title, picList } = payload;

  // 图片加载错误状态
  const [imageErrors, setImageErrors] = useState<{ [key: number]: boolean }>({});

  // 防御性检查
  if (!title) {
    return null;
  }

  // 获取图片列表（最多3张用于堆叠）
  const displayPics = (picList || []).slice(0, 3);
  const hasMultiplePics = displayPics.length > 1;

  // 处理图片 URL
  const getImageUrl = (pic: string) => {
    return pic.startsWith('http') ? pic : `${CDN_PREFIX}${pic}`;
  };

  // 计算堆叠区域宽度
  const stackWidth = hasMultiplePics ? 48 + (displayPics.length - 1) * 8 : 48;

  return (
    <div className="flex w-fit max-w-[300px] items-center gap-3 overflow-hidden rounded-md bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
      {/* 图片区域 - 堆叠展示 */}
      <div className="relative flex-shrink-0" style={{ width: stackWidth, height: 48 }}>
        {displayPics.length > 0 ? (
          displayPics.map((pic, idx) => {
            const imageUrl = getImageUrl(pic);
            // 从后往前渲染，最后一张在最上面
            const reverseIdx = displayPics.length - 1 - idx;
            return (
              <div
                key={idx}
                className="absolute h-12 w-12 overflow-hidden rounded-lg bg-gray-100 shadow-sm"
                style={{
                  left: reverseIdx * 8,
                  zIndex: idx + 1,
                }}
              >
                {imageErrors[idx] ? (
                  <div className="flex h-full w-full items-center justify-center">
                    <HiHome className="h-5 w-5 text-gray-300" />
                  </div>
                ) : (
                  <img
                    src={imageUrl}
                    alt={`${title} - ${idx + 1}`}
                    className="h-full w-full object-cover"
                    onError={() => setImageErrors((prev) => ({ ...prev, [idx]: true }))}
                  />
                )}
              </div>
            );
          })
        ) : (
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100">
            <HiHome className="h-5 w-5 text-gray-300" />
          </div>
        )}
      </div>

      {/* 标题及 ID 区域 */}
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="line-clamp-1 text-[14px] font-medium text-gray-800" title={title}>
          {title}
        </span>
        {payload.houseCodes && payload.houseCodes.length > 0 && (
          <div className="flex items-start gap-1 text-[10px] text-gray-500">
            <span className="flex-shrink-0 leading-relaxed">ID:</span>
            <span className="break-all leading-relaxed">{payload.houseCodes.join('、')}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompactCard;
