import React, { useState } from 'react';

import { BsBuilding, BsGeoAlt, BsHouseDoor, BsImage, BsMegaphone } from 'react-icons/bs';

import { ICommunityAlertPayload, ICommunityCardPayload } from '../types';

// 小区推送提醒组件 - 纯展示
const CommunityAlert: React.FC<{ payload: ICommunityAlertPayload }> = ({ payload }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadFailed, setIsLoadFailed] = useState(false);

  const handleImageError = () => {
    setIsLoading(false);
    setIsLoadFailed(true);
  };

  // 解析嵌套的小区数据
  let communityData: ICommunityCardPayload | null = null;
  try {
    communityData = JSON.parse(payload.data) as ICommunityCardPayload;
  } catch {
    // 解析失败时 communityData 保持为 null
  }

  // 如果解析失败，显示简单的提醒消息
  if (!communityData) {
    return (
      <div className="w-[280px] overflow-hidden rounded-md border border-gray-200 bg-white">
        <div className="flex items-center gap-2 bg-amber-50 px-3 py-2">
          <BsMegaphone className="h-4 w-4 flex-shrink-0 text-amber-500" />
          <p className="text-sm text-gray-700">{payload.alert}</p>
        </div>
      </div>
    );
  }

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
            src={communityData?.communityImageUrl}
            alt={communityData?.communityTitle || '小区图片'}
            className={`h-full w-full object-cover ${isLoading ? 'opacity-0' : 'opacity-100'}`}
            onLoad={() => setIsLoading(false)}
            onError={handleImageError}
          />
        )}
        {/* 在售数量标签 */}
        {communityData?.onSaleCount > 0 && (
          <div className="absolute right-2 top-2 flex items-center gap-1 rounded-full bg-teal-500 px-2 py-0.5 text-xs font-medium text-white shadow-sm">
            <BsHouseDoor className="h-3 w-3" />
            <span>在售 {communityData?.onSaleCount} 套</span>
          </div>
        )}
      </div>

      {/* 信息区域 */}
      <div className="px-3 py-2.5">
        {/* 推送通知/提醒内容 (Notice) - 更加融入布局 */}
        <div className="mb-2 flex items-start gap-1.5 border-b border-gray-50 pb-2">
          <BsMegaphone className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-amber-500" />
          <p className="text-[13px] leading-snug text-gray-500">{payload.alert}</p>
        </div>

        {/* 小区名称 */}
        <h3 className="mb-0.5 truncate text-sm font-semibold text-gray-900">
          {communityData?.communityTitle}
        </h3>

        {/* 位置信息 */}
        <div className="flex items-center gap-1.5 text-xs text-gray-600">
          <BsGeoAlt className="h-3 w-3 flex-shrink-0 text-gray-400" />
          <span className="truncate">
            {communityData.districtName}
            {communityData.bizCircleName && ` · ${communityData.bizCircleName}`}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CommunityAlert;
