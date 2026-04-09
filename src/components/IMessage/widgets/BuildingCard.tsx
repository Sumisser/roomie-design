import React, { useState } from 'react';

import { BsBuilding, BsImage } from 'react-icons/bs';

import { IBuildingCardPayload } from '../types';

// 房源卡片组件 - 纯展示
const BuildingCard: React.FC<{ payload: IBuildingCardPayload }> = ({ payload }) => {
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
            src={payload.buildingImgUrl}
            alt={payload.buildingName || '房源图片'}
            className={`h-full w-full object-cover ${isLoading ? 'opacity-0' : 'opacity-100'}`}
            onLoad={() => setIsLoading(false)}
            onError={handleImageError}
          />
        )}
      </div>

      {/* 信息区域 */}
      <div className="p-3">
        {/* 楼盘名称 */}
        <h3 className="mb-1 truncate text-sm font-semibold text-gray-900">
          {payload.buildingName}
        </h3>

        {/* 价格 */}
        {payload.avgPrice && (
          <p className="mb-2 text-sm font-medium text-orange-500">{payload.avgPrice}</p>
        )}

        {/* 户型和面积 */}
        <div className="flex items-center gap-2 text-xs text-gray-600">
          {payload.roomType && <span>{payload.roomType}</span>}
          {payload.roomType && payload.area && <span className="text-gray-300">|</span>}
          {payload.area && <span>{payload.area}</span>}
        </div>
      </div>
    </div>
  );
};

export default BuildingCard;
