import React, { useState } from 'react';

import { HiUser } from 'react-icons/hi';

import { IDisplayAgentCard } from '../types';

interface IAgentCardProps {
  payload: IDisplayAgentCard;
}

/**
 * 1018: 经纪人卡片
 * 展示经纪人头像、姓名、标签和消息预览
 */
const AgentCard: React.FC<IAgentCardProps> = ({ payload }) => {
  const { avatar, title, tags, messagePreview } = payload;

  // 头像加载错误状态
  const [avatarError, setAvatarError] = useState(false);

  // 防御性检查
  if (!title) {
    return null;
  }

  return (
    <div className="w-[340px] overflow-hidden rounded-md bg-[#F8F8F8] shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
      <div className="flex items-start gap-3 p-4">
        {/* 头像 */}
        <div className="h-12 w-12 flex-shrink-0 overflow-hidden rounded-full bg-gray-200">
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

        {/* 信息区域 */}
        <div className="min-w-0 flex-1">
          {/* 姓名和标签行 */}
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <span className="text-[16px] font-bold text-gray-900">{title}</span>
            {tags && tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="rounded border border-gray-300 px-1.5 py-0.5 text-[11px] text-gray-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* 消息预览 */}
          {messagePreview?.unreadMsg && (
            <p className="line-clamp-1 text-[13px] text-gray-500">{messagePreview.unreadMsg}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AgentCard;
