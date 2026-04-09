import React, { useState } from 'react';

import { HiUser } from 'react-icons/hi';

import { IDisplayFindHouseAgentCard } from '../types';

interface IFindHouseAgentCardProps {
  payload: IDisplayFindHouseAgentCard;
}

const FindHouseAgentCard: React.FC<IFindHouseAgentCardProps> = ({ payload }) => {
  const [avatarError, setAvatarError] = useState(false);
  const { uiModel } = payload;
  if (!uiModel) return null;

  const { avatar, name, brand, desc } = uiModel;

  return (
    <div className="flex w-[320px] items-center justify-between overflow-hidden rounded-xl border border-gray-100 bg-white p-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
      <div className="flex items-center gap-3">
        {/* avatar background */}
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-gradient-to-b from-[#FFF5DD] to-white">
          {!avatar || avatarError ? (
            <div className="flex h-full w-full items-center justify-center">
              <HiUser className="h-6 w-6 text-orange-200" />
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

        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-[15px] font-medium text-[#222222]">{name}</span>
            {brand && (
              <span className="inline-flex shrink-0 translate-y-px items-center justify-center rounded-[2px] border border-[#a6c0fa80] bg-[#F4F7FF] px-1 py-0.5 text-[10px] leading-none text-[#446ED3]">
                {brand}
              </span>
            )}
          </div>
          <span className="truncate text-[12px] text-[#999999]">{desc}</span>
        </div>
      </div>

      {/* black button - No interaction per request */}
      <div className="ml-2 flex shrink-0 items-center justify-center rounded-md bg-[#222222] px-3.5 py-1.5 text-[13px] text-white">
        添加微信
      </div>
    </div>
  );
};

export default FindHouseAgentCard;
