import React, { useState } from 'react';

import { HiUser } from 'react-icons/hi';

import { IDisplayButlerCard } from '../types';

interface IButlerCardProps {
  payload: IDisplayButlerCard;
}

/**
 * 1017: 管家卡片
 * 展示管家信息、身份标识及添加好友引导
 */
const ButlerCard: React.FC<IButlerCardProps> = ({ payload }) => {
  const { title, subTitle, avatar, avatarTag, titleTag, coverPic, actionArea } = payload;
  const [avatarError, setAvatarError] = useState(false);

  // 防御性检查
  if (!title) {
    return null;
  }

  return (
    <div className="w-[300px] overflow-hidden rounded-md bg-white shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
      {/* 上半部分：用户信息区域 */}
      {/* 使用背景图，如果没有则使用默认渐变 */}
      <div
        className="relative bg-cover bg-center bg-no-repeat p-4 pb-2"
        style={{
          backgroundImage: coverPic ? `url(${coverPic})` : undefined,
          background: !coverPic ? 'linear-gradient(180deg, #FFF5EB 0%, #FFFFFF 100%)' : undefined,
        }}
      >
        <div className="flex items-start gap-3">
          {/* 头像区域 */}
          <div className="relative">
            <div className="h-12 w-12 overflow-hidden rounded-full border-2 border-white shadow-sm">
              {avatarError || !avatar ? (
                <div className="flex h-full w-full items-center justify-center bg-gray-200">
                  <HiUser className="h-6 w-6 text-gray-400" />
                </div>
              ) : (
                <img
                  src={avatar}
                  alt={title}
                  className="h-full w-full object-cover"
                  onError={() => setAvatarError(true)}
                />
              )}
            </div>
            {/* 头像右下角角标 (avatarTag) */}
            {avatarTag && (
              <img
                src={avatarTag}
                alt=""
                className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border border-white bg-white object-contain"
              />
            )}
          </div>

          {/* 信息区域 */}
          <div className="min-w-0 flex-1 pt-1">
            <div className="mb-1 flex items-center gap-1.5">
              <h3 className="truncate text-[16px] font-bold text-gray-900">{title}</h3>
              {/* 标题旁边的角标 (titleTag) - 如"贝壳" */}
              {titleTag && <img src={titleTag} alt="" className="h-4 object-contain" />}
            </div>
            <p className="line-clamp-1 text-[12px] text-gray-500">{subTitle}</p>
          </div>
        </div>
      </div>

      {/* 分隔线区域 - 带装饰点 */}
      <div className="flex items-center gap-2 px-4 py-2">
        {/* 左侧装饰点 (两个菱形/星星) - 使用 CSS 模拟或 SVG 这里简化为图标 */}
        <div className="flex gap-0.5 text-[#E2E2E2]">
          <div className="h-1.5 w-1.5 rotate-45 bg-[#E2E2E2]" />
          <div className="h-1.5 w-1.5 rotate-45 bg-[#E2E2E2]/60" />
        </div>
        {/* 虚线 */}
        <div className="h-[1px] flex-1 border-t border-dashed border-gray-200" />
      </div>

      {/* 下半部分：操作引导区域 */}
      {actionArea && (
        <div className="flex items-center justify-between gap-2 px-4 pb-4 pt-1">
          <p className="line-clamp-1 text-[12px] text-gray-400">{actionArea.guideText}</p>
          <div className="flex-shrink-0 rounded-full bg-[#3072F6] px-5 py-1.5 text-[13px] font-bold text-white">
            {actionArea.buttonText}
          </div>
        </div>
      )}
    </div>
  );
};

export default ButlerCard;
