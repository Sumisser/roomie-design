import React from "react";

import { HiChevronRight, HiHome } from "react-icons/hi";

import { IDisplayRankingListCard } from "../types";

interface IRankingListCardProps {
  payload: IDisplayRankingListCard;
}

/**
 * 1019: 榜单卡片
 * 展示房源排行榜，包含标题区域、榜单列表和操作按钮
 */
const RankingListCard: React.FC<IRankingListCardProps> = ({ payload }) => {
  const { titleArea, list, actionArea } = payload;

  // 图片加载失败状态
  const [imageError, setImageError] = React.useState<{ [key: string]: boolean }>({});

  // 防御性检查
  if (!titleArea || !list || list.length === 0) {
    return null;
  }

  return (
    <div className="w-[340px] overflow-hidden rounded-md bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
      {/* 标题区域 - 带背景图 */}
      <div
        className="relative flex items-center gap-2 px-4 py-3"
        style={{
          background: titleArea.coverPic
            ? `url(${titleArea.coverPic}) center/cover no-repeat`
            : "linear-gradient(135deg, #FFF5EB 0%, #FFE8D5 100%)",
        }}
      >
        {/* 标题图标 */}
        {titleArea.coverIcon && (
          <img
            src={titleArea.coverIcon}
            alt=""
            className="h-8 w-8 object-contain"
            onError={() => setImageError((prev) => ({ ...prev, titleIcon: true }))}
          />
        )}
        <div>
          <h3 className="text-[16px] font-bold text-[#8B4513]">{titleArea.title}</h3>
          {titleArea.subTitle && <p className="text-[12px] text-[#A0522D]">{titleArea.subTitle}</p>}
        </div>
      </div>

      {/* 榜单列表 */}
      <div className="px-4 py-3">
        <div className="space-y-3">
          {list.map((item, index) => (
            <div key={item.houseCode || index} className="flex items-start gap-3">
              {/* 房源图片 + 排名角标 */}
              <div className="relative h-[72px] w-[96px] flex-shrink-0 overflow-hidden rounded-lg">
                {imageError[`house-${item.houseCode}`] || !item.coverPic ? (
                  <div className="flex h-full w-full items-center justify-center bg-gray-100">
                    <HiHome className="h-6 w-6 text-gray-300" />
                  </div>
                ) : (
                  <img
                    src={item.coverPic}
                    alt={item.title}
                    className="h-full w-full object-cover"
                    onError={() =>
                      setImageError((prev) => ({
                        ...prev,
                        [`house-${item.houseCode}`]: true,
                      }))
                    }
                  />
                )}
                {/* 排名角标 - 加载失败时不显示 */}
                {item.rankTag && !imageError[`rank-${item.houseCode}`] && (
                  <img
                    src={item.rankTag}
                    alt={`第${item.rank}名`}
                    className="absolute left-0 top-0 h-6 w-6 object-contain"
                    onError={() =>
                      setImageError((prev) => ({
                        ...prev,
                        [`rank-${item.houseCode}`]: true,
                      }))
                    }
                  />
                )}
              </div>

              {/* 房源信息 */}
              <div className="min-w-0 flex-1">
                {/* 推荐理由 */}
                {item.recommendReason && (
                  <div className="mb-1 inline-block rounded bg-[#FFF5EB] px-1.5 py-0.5">
                    <span className="text-[11px] text-[#C75C0E]">{item.recommendReason}</span>
                  </div>
                )}
                {/* 标题 */}
                <h4 className="mb-1 line-clamp-1 text-[13px] leading-tight text-gray-800">
                  {item.title}
                </h4>
                {/* 价格 */}
                <div className="flex items-baseline gap-0.5">
                  <span className="text-[18px] font-bold leading-none text-[#C75C0E]">
                    {item.totalPrice}
                  </span>
                  <span className="text-[12px] text-[#C75C0E]">{item.totalPriceUnit}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 底部操作按钮 */}
      {actionArea && (
        <div className="border-t border-gray-100 px-4 py-3">
          <div className="flex items-center justify-center gap-1 rounded-full border border-gray-200 bg-white py-2 text-[13px] text-gray-600 transition-colors">
            <span>{actionArea.buttonText.replace(" >", "")}</span>
            <HiChevronRight className="h-3.5 w-3.5" />
          </div>
        </div>
      )}
    </div>
  );
};

export default RankingListCard;
