import React, { useState } from 'react';

import { BsBuilding, BsGeoAlt, BsHouseDoor, BsImage } from 'react-icons/bs';

import { ICommunityCardPayload } from '../types';

// 小区卡片组件 - 纯展示
const CommunityCard: React.FC<{ payload: ICommunityCardPayload }> = ({ payload }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadFailed, setIsLoadFailed] = useState(false);

  const handleImageError = () => {
    setIsLoading(false);
    setIsLoadFailed(true);
  };

  return (
    <div className="w-[280px] overflow-hidden rounded-md border border-gray-200 bg-white">
      {/* 图片区域 */}
      <div className="relative h-36 w-full bg-gray-100">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <BsImage className="h-6 w-6 text-gray-300" />
          </div>
        )}
        {isLoadFailed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100">
            <BsBuilding className="h-8 w-8 text-gray-300" />
            <p className="mt-1 text-xs text-gray-400">图片加载失败</p>
          </div>
        ) : (
          <img
            src={payload.communityImageUrl}
            alt={payload.communityTitle || '小区图片'}
            className={`h-full w-full object-cover ${isLoading ? 'opacity-0' : 'opacity-100'}`}
            onLoad={() => setIsLoading(false)}
            onError={handleImageError}
          />
        )}
        {/* 在售数量标签 */}
        {payload?.onSaleCount > 0 && (
          <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-teal-500 px-2 py-0.5 text-xs font-medium text-white">
            <BsHouseDoor className="h-3 w-3" />
            <span>在售 {payload?.onSaleCount} 套</span>
          </div>
        )}
      </div>

      {/* 信息区域 */}
      <div className="p-3">
        {/* 小区名称 */}
        <h3 className="mb-1 truncate text-sm font-semibold text-gray-900">
          {payload?.communityTitle}
        </h3>

        {/* 位置信息 */}
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <BsGeoAlt className="h-3 w-3 flex-shrink-0 text-gray-400" />
          <span className="truncate">
            {payload.districtName}
            {payload.bizCircleName && ` · ${payload.bizCircleName}`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CommunityCard;
