import React, { useState } from "react";

import { HiUser } from "react-icons/hi";

import { IDisplayExpertChatCard } from "../types";

interface IExpertChatCardProps {
  payload: IDisplayExpertChatCard;
}

/**
 * 处理 App 端下发的 ARGB 颜色格式 (#AARRGGBB) 转换为 Web 兼容格式 (#RRGGBBAA)
 */
const parseColor = (color?: string, defaultColor?: string) => {
  if (!color) return defaultColor;
  let parsedColor = color;
  // 如果是 #AARRGGBB (9字符)，转换为 #RRGGBBAA
  if (color.startsWith("#") && color.length === 9) {
    const alpha = color.substring(1, 3);
    const rgb = color.substring(3, 9);
    parsedColor = `#${rgb}${alpha}`;
  }
  return parsedColor;
};

/** 弧形左箭头图标 */
const ReplyArrowIcon = ({ color }: { color?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-[14px] w-[14px] flex-shrink-0"
    style={{ color: color || "#222222" }}
  >
    <polyline points="9 14 4 9 9 4" />
    <path d="M20 20v-7a4 4 0 0 0-4-4H4" />
  </svg>
);

/**
 * 1022: 专家对话卡片 (紧凑版)
 * 支持自定义背景图、文字颜色，以及突破上边界的半身像
 */
const ExpertChatCard: React.FC<IExpertChatCardProps> = ({ payload }) => {
  const { title, avatar, tags, features, quickActions, bgImageUrl, titleColor } = payload;
  const [avatarError, setAvatarError] = useState(false);

  if (!title) return null;

  return (
    <div
      className="relative -m-3 flex flex-col gap-2 rounded-xl bg-[#F3F4F6] p-3"
      style={{ width: 320 }}
    >
      {/* ── 主卡片区域 ── */}
      <div className="relative mt-[24px]">
        {/* 头像 (绝对定位，突破上边界) */}
        {!avatarError && avatar ? (
          <img
            src={avatar}
            alt={title}
            className={`absolute z-20 object-contain drop-shadow-sm transition-all ${
              bgImageUrl ? "left-6 top-[-16px] h-[68px]" : "left-2 top-[-30px] h-[64px]"
            }`}
            onError={() => setAvatarError(true)}
          />
        ) : (
          <div className="absolute left-4 top-[-20px] z-20 flex h-[48px] w-[48px] items-center justify-center rounded-full bg-gray-200">
            <HiUser className="h-6 w-6 text-gray-400" />
          </div>
        )}

        {/* 卡片背景 */}
        <div
          className={`relative ${
            !bgImageUrl ? "overflow-hidden rounded-[16px] border border-transparent shadow-sm" : ""
          }`}
          style={{
            backgroundColor: bgImageUrl ? "transparent" : "#e8c6a5",
            backgroundImage: bgImageUrl ? `url(${bgImageUrl})` : undefined,
            backgroundSize: "100% 100%",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            // 给背景图自身带有的透明 padding 留出空间
            padding: bgImageUrl ? "8px 12px 14px 12px" : "0",
          }}
        >
          {/* 标题 */}
          <div className="flex h-[44px] items-center pl-[88px]">
            <span
              style={{ color: parseColor(titleColor, "#FFFFFF") }}
              className="mt-3 text-[15px] font-bold drop-shadow-sm"
            >
              {title}
            </span>
          </div>

          {/* 白色功能内容区 */}
          <div className="m-0.5 mt-0 rounded-[14px] bg-white px-3.5 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.02)]">
            {/* 标签列表 */}
            {tags && tags.filter((t) => t.text).length > 0 && (
              <div className="mb-2.5 flex flex-wrap gap-1.5">
                {tags
                  .filter((t) => t.text)
                  .map((tag, idx) => (
                    <span
                      key={idx}
                      className="rounded px-1.5 py-[3px] text-[11px] font-medium leading-none"
                      style={{
                        backgroundColor: parseColor(tag.bgColor, "#FAF3EE"),
                        color: parseColor(tag.textColor, "#B68A65"),
                      }}
                    >
                      {tag.text}
                    </span>
                  ))}
              </div>
            )}

            {/* 特性列表 */}
            {features && features.length > 0 && (
              <div className="flex flex-col gap-1.5">
                {features.map((feature, idx) => (
                  <p
                    key={idx}
                    className="text-[13px] leading-relaxed"
                    style={{ color: parseColor(feature.textColor, "#222222") }}
                  >
                    {feature.text}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── 快捷回复按钮 ── */}
      {quickActions && quickActions.length > 0 && (
        <div className="flex flex-col gap-2 pl-3">
          {quickActions.map((action, idx) => {
            const btnColor = parseColor(action.textColor, "#222222");
            return (
              <div
                key={idx}
                className="flex w-fit cursor-pointer items-center gap-1.5 rounded-[16px] border border-gray-100 bg-white px-3.5 py-2 shadow-sm active:bg-gray-50"
              >
                <ReplyArrowIcon color={btnColor} />
                <span className="text-[13px] font-medium" style={{ color: btnColor }}>
                  {action.text}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ExpertChatCard;
