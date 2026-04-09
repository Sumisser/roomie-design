import { message } from "antd";

import React, { useState } from "react";

import { BsImages } from "react-icons/bs";

import { copyText } from "@/lib/utils";

import { IDisplayHouseDataCard } from "../types";

interface IHouseDataCardProps {
  payload: IDisplayHouseDataCard;
}

const QuoteIcon = () => (
  <svg
    width="18"
    height="14"
    viewBox="0 0 24 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="block select-none bg-white pr-1"
  >
    <path
      d="M9.54545 10.6667C9.54545 13.9797 6.85827 16.6667 3.54545 16.6667C2.9734 16.6667 2.41908 16.5866 1.89422 16.4367C2.79361 18.0673 4.54575 19.1667 6.54545 19.1667V20C3.23254 20 0.545455 17.3129 0.545455 14V0H9.54545V10.6667ZM24 10.6667C24 13.9797 21.3129 16.6667 18 16.6667C17.428 16.6667 16.8736 16.5866 16.3488 16.4367C17.2482 18.0673 18.9003 19.1667 20.9 19.1667V20C17.5871 20 14.9 17.3129 14.9 14V0H24V10.6667Z"
      fill="#ECECE2"
    />
  </svg>
);

const HouseDataCard: React.FC<IHouseDataCardProps> = ({ payload }) => {
  const [imgError, setImgError] = useState(false);
  const { uiModel, webScheme, nativeScheme } = payload;
  if (!uiModel) return null;

  const {
    imageUrl,
    title,
    subTitle,
    price,
    recommendReason,
    originalPrice,
    houseCode,
    rentPriceUnit,
  } = uiModel;

  return (
    <a
      href={webScheme || nativeScheme || "#"}
      className="flex w-[340px] flex-col rounded-[16px] border border-[#F2F2F2] bg-white p-3.5 shadow-[0_2px_12px_rgba(40,40,120,0.03)] transition-opacity hover:opacity-90"
    >
      {/* 上半部分 */}
      <div className="flex gap-3">
        {/* 左侧图片 */}
        <div className="flex h-[90px] w-[116px] shrink-0 items-center justify-center overflow-hidden rounded-[8px] bg-gray-50">
          {imageUrl && !imgError ? (
            <img
              src={imageUrl}
              alt={title || "房源图片"}
              className="h-full w-full object-cover"
              onError={() => setImgError(true)}
            />
          ) : (
            <BsImages className="text-gray-200" size={32} />
          )}
        </div>

        {/* 右侧信息 */}
        <div className="flex min-w-0 flex-1 flex-col py-0.5">
          <div className="mb-1 truncate text-[16px] font-medium leading-[1.3] text-[#222222]">
            {title}
          </div>
          <div className="truncate text-[12px] text-[#999999] opacity-80">
            {subTitle}
          </div>

          {houseCode && (
            <div
              className="mt-0.5 cursor-pointer select-text break-all text-[10px] leading-normal text-[#BBBBBB] transition-colors hover:text-[#7186F0]"
              title="点击复制房源编码"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                copyText(houseCode || "");
                message.success("房源编码已复制");
              }}
            >
              房源编码：{houseCode}
            </div>
          )}

          <div className="mt-auto flex items-baseline gap-[2px]">
            <span className="text-[18px] font-bold text-[#F14B3B]">
              {price}
            </span>
            <span className="text-[11px] font-bold text-[#F14B3B]">
              {rentPriceUnit || "元/月"}
            </span>
            {originalPrice && (
              <span className="ml-[6px] text-[12px] font-medium text-[#C4C4C4] line-through decoration-[#DBDBDB]">
                {originalPrice}
                {originalPrice.includes("月") ? "" : "/月"}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 下半部分：推荐理由 */}
      {recommendReason && (
        <div className="relative mt-3 pt-2">
          {/* 虚线背景 */}
          <div className="absolute left-0 right-0 top-0 h-[1px] border-t border-dashed border-[#E5E5E5]" />

          <div className="relative text-[13px] leading-[1.6] text-[#B57C34]">
            {/* 绝对定位将引号压在线上并挤开一部分换行空间 */}
            <span className="absolute -left-0 -top-[9px] inline-block bg-white pr-2">
              <QuoteIcon />
            </span>
            <div className="whitespace-normal break-words indent-[24px] opacity-90">
              {recommendReason}
            </div>
          </div>
        </div>
      )}
    </a>
  );
};

export default HouseDataCard;
