import React, { useState } from 'react';

import { HiUser } from 'react-icons/hi';

import { IDisplayGroupExpertCard } from '../types';

interface IGroupExpertCardProps {
  payload: IDisplayGroupExpertCard;
}

const GroupExpertCard: React.FC<IGroupExpertCardProps> = ({ payload }) => {
  const [avatarError, setAvatarError] = useState(false);
  const { uiModel } = payload;
  if (!uiModel) return null;

  const { avatar, name, tag, brand, shopName } = uiModel;
  const displayTag = tag || '区域专家';

  return (
    <div className="flex w-[320px] flex-col overflow-hidden rounded-xl border border-[#FAEDE1] bg-[#FFF6EB] shadow-sm">
      {/* 顶部提示区域 */}
      <div className="relative z-0 h-[42px] px-3 pt-2.5">
        <span className="text-[14px] font-medium leading-none text-[#333333]">
          已为您接入{displayTag}，全程协助找房
        </span>
        {/* 背景印章水印 */}
        <div className="pointer-events-none absolute -right-3 -top-6 flex h-[80px] w-[80px] -rotate-[15deg] select-none items-center justify-center rounded-full border border-dashed border-[#D3A772] opacity-25">
          <div className="flex h-[64px] w-[64px] items-center justify-center rounded-full border border-[#D3A772]">
            <span className="whitespace-nowrap text-[12px] font-bold tracking-widest text-[#D3A772]">
              {displayTag}
            </span>
          </div>
        </div>
      </div>

      {/* 下方卡片区域 - 圆角覆盖上面 */}
      <div className="relative z-10 flex items-center justify-between rounded-xl bg-white p-3 shadow-[0_-2px_10px_rgba(0,0,0,0.02)]">
        <div className="flex items-center gap-2.5">
          {/* 头像 */}
          <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full bg-gray-100">
            {!avatar || avatarError ? (
              <div className="flex h-full w-full items-center justify-center">
                <HiUser className="h-6 w-6 text-gray-400" />
              </div>
            ) : (
              <img
                src={avatar}
                alt={name}
                className="h-full w-full object-cover"
                onError={() => setAvatarError(true)}
              />
            )}
          </div>

          <div className="flex flex-col justify-center gap-1.5 pt-0.5">
            <div className="flex items-center gap-1.5">
              <span className="truncate text-[16px] font-semibold leading-none text-[#222222]">
                {name}
              </span>
              {tag && (
                <span className="shrink-0 rounded-[2px] bg-[#FFF8EA] px-1 py-[2px] text-[10px] font-medium leading-none text-[#B88140]">
                  {tag}
                </span>
              )}
            </div>
            <div className="flex items-center truncate text-[12px] leading-none text-[#999999]">
              {brand && <span>{brand}</span>}
              {brand && shopName && <span className="px-1.5 text-[#E5E5E5]">|</span>}
              {shopName && <span>{shopName}</span>}
            </div>
          </div>
        </div>

        {/* 黑色按钮 */}
        <div className="ml-2 flex shrink-0 items-center justify-center rounded-md bg-[#222222] px-3.5 py-1.5 text-[13px] text-white">
          继续沟通
        </div>
      </div>
    </div>
  );
};

export default GroupExpertCard;
