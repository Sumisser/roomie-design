import React, { useState } from 'react';

import { HiUser } from 'react-icons/hi2';

import { IDisplayExpertCard } from '../types';

interface IExpertServiceCardProps {
  payload: IDisplayExpertCard;
}

const ExpertServiceCard: React.FC<IExpertServiceCardProps> = ({ payload }) => {
  const { title, subTitle, avatar, actionArea } = payload;
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative w-[300px] overflow-hidden rounded-md border border-gray-100 bg-white p-4 shadow-sm">
      {/* 背景装饰：右侧淡入的圆形或图形 */}
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-blue-50 opacity-50" />

      <div className="relative z-10 flex items-start gap-3">
        {/* 头像 */}
        <div className="relative flex-shrink-0">
          {!imgError ? (
            <img
              src={avatar}
              alt={title}
              className="h-12 w-12 rounded-full border border-gray-100 bg-gray-100 object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-gray-100 bg-gray-100">
              <HiUser className="h-6 w-6 text-gray-400" />
            </div>
          )}
        </div>

        {/* 信息区域 */}
        <div className="min-w-0 flex-1 pt-0.5">
          <div className="mb-1 flex items-center gap-2">
            <span className="truncate text-sm font-bold text-gray-900">{title}</span>
          </div>
          <div className="line-clamp-2 text-xs leading-snug text-gray-500">{subTitle}</div>
        </div>

        {/* 按钮 - 右侧垂直居中或右上角操作 */}
        {actionArea && (
          <div className="ml-2 flex-shrink-0 self-center">
            <button className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-500 transition-colors hover:bg-blue-100">
              {actionArea.buttonText}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExpertServiceCard;
