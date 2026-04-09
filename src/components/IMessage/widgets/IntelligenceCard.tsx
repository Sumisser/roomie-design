import { message } from "antd";

import React from "react";

import { LuChevronRight } from "react-icons/lu";

import { copyText } from "@/lib/utils";

import { IDisplayIntelligenceCard } from "../types";

interface IIntelligenceCardProps {
  payload: IDisplayIntelligenceCard;
}

const SparkleIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="mr-1 inline-block shrink-0"
  >
    <path
      d="M7 0L8.2 4.8L13 6L8.2 7.2L7 12L5.8 7.2L1 6L5.8 4.8L7 0Z"
      fill="#7186F0"
    />
    <path
      d="M10.5 9.5L11.2 11.2L13 12L11.2 12.8L10.5 14.5L9.8 12.8L8 12L9.8 11.2L10.5 9.5Z"
      fill="#A7B7FB"
    />
  </svg>
);

const IntelligenceCard: React.FC<IIntelligenceCardProps> = ({ payload }) => {
  const { uiModel } = payload;
  if (!uiModel) return null;

  const { topDesc, intelligenceInfo } = uiModel;

  return (
    <div className="relative w-[340px]">
      <div className="relative rounded-[16px] border border-[#E9E4FC] bg-[linear-gradient(180deg,#FBFBFF_0%,#FFFFFF_100px)] px-4 pb-2 pt-4 shadow-[0_2px_12px_rgba(40,40,120,0.03)] selection:bg-[#7186F0] selection:text-white">
        {topDesc && (
          <div className="mb-4 text-[14px] font-medium text-[#222222]">
            {topDesc}
          </div>
        )}

        <div className="flex flex-col">
          {intelligenceInfo?.map((info, index) => {
            const isLast = index === intelligenceInfo.length - 1;
            return (
              <div
                key={index}
                className={`flex flex-col ${
                  isLast
                    ? ""
                    : "mb-4 border-b border-dashed border-[#F0F0F0] pb-4"
                }`}
              >
                {/* 小区名称 */}
                {info.resblockName && (
                  <a
                    href={info.resblockSearchScheme || "#"}
                    className="mb-2 flex w-fit items-center text-[15px] font-medium text-[#5569CD] transition-opacity hover:opacity-80"
                  >
                    <SparkleIcon />
                    <span className="truncate">{info.resblockName}</span>
                    <LuChevronRight className="ml-0.5 h-4 w-4 shrink-0 opacity-80" />
                  </a>
                )}

                {/* 小区标签 */}
                {info.resblockComment && info.resblockComment.length > 0 && (
                  <div className="mb-3 flex flex-wrap gap-[6px]">
                    {info.resblockComment.map((comment, i) => (
                      <span
                        key={i}
                        className="break-all rounded-[4px] border border-[#EBEBEB] bg-white px-1.5 py-[2px] text-[11px] leading-tight text-[#888888]"
                      >
                        {comment}
                      </span>
                    ))}
                  </div>
                )}

                {/* 房源卡片 */}
                {info.houseCard && (
                  <a
                    href={info.houseCard.houseDetailScheme || "#"}
                    className="flex items-start gap-2.5 transition-opacity hover:opacity-90"
                  >
                    {/* 封面图 */}
                    <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gray-100">
                      {info.houseCard.pic ? (
                        <img
                          src={info.houseCard.pic}
                          className="h-full w-full object-cover"
                          alt="house"
                        />
                      ) : (
                        <div className="h-full w-full bg-gray-100" />
                      )}
                    </div>

                    {/* 右侧信息 */}
                    <div className="flex min-h-[72px] w-[calc(100%-82px)] flex-1 flex-col py-[1px]">
                      {info.houseCard.houseComment && (
                        <div className="mb-1.5 line-clamp-2 text-[13px] font-medium leading-[1.3] text-[#222222]">
                          <span className="inline-flex translate-y-[2px]">
                            <SparkleIcon />
                          </span>
                          {info.houseCard.houseComment}
                        </div>
                      )}

                      {info.houseCard.houseDesc && (
                        <div className="mt-auto w-full truncate text-[11px] leading-normal text-[#999999]">
                          {info.houseCard.houseDesc}
                        </div>
                      )}

                      {/* 价格 */}
                      <div className="mt-0.5 flex items-baseline gap-[2px]">
                        <span className="text-[15px] font-bold text-[#222222]">
                          {info.houseCard.price || "--"}
                        </span>
                        <span className="text-[11px] font-medium text-[#222222]">
                          {info.houseCard.priceUnit || "元/月"}
                        </span>
                      </div>

                      {/* 房源ID */}
                      {info.houseCard?.houseCode && (
                        <div
                          className="mt-0.5 cursor-pointer select-text break-all text-[10px] leading-normal text-[#BBBBBB] transition-colors hover:text-[#7186F0]"
                          title="点击复制房源编码"
                          onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            copyText(info.houseCard?.houseCode || "");
                            message.success("房源编码已复制");
                          }}
                        >
                          房源编码：{info.houseCard.houseCode}
                        </div>
                      )}
                    </div>
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default IntelligenceCard;
