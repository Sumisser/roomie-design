import React from "react";

import { IDisplayQuickReplyCard } from "../types";

interface IQuickReplyCardProps {
  payload: IDisplayQuickReplyCard;
}

// 消息图标 SVG（内联，避免使用 emoji）
const ChatIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-[14px] w-[14px] flex-shrink-0"
  >
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);

/**
 * 1023: 快捷回复卡片
 * - msgContent：消息气泡（无背景图时用柔和灰色渐变，不使用纯白）
 * - quickActions：视觉上位于气泡外部，以独立胶囊按钮呈现，使用统一的 Indigo 配色
 */
const QuickReplyCard: React.FC<IQuickReplyCardProps> = ({ payload }) => {
  const { msgContent, bgImageUrl, quickActions } = payload;

  const hasBg = !!bgImageUrl;

  return (
    <div className="-m-3 flex flex-col gap-2.5 overflow-hidden rounded-xl bg-[#F3F4F6] p-3">
      {/* ── 消息气泡区域 ── */}
      {msgContent && (
        <div
          className="relative max-w-[260px] overflow-hidden rounded-2xl"
          style={
            hasBg
              ? {
                  backgroundImage: `url(${bgImageUrl})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }
              : {
                  background:
                    "linear-gradient(135deg, rgb(238, 242, 255) 0%, rgb(224, 231, 255) 100%)",
                }
          }
        >
          {/* 背景图时叠加蒙层确保可读性 */}
          {hasBg && <div className="absolute inset-0 bg-black/25" />}
          <p
            className="relative z-10 px-4 py-3 text-[14px] leading-relaxed"
            style={{ color: hasBg ? "#FFFFFF" : "#1E1B4B" }}
          >
            {msgContent}
          </p>
        </div>
      )}

      {/* ── 快捷操作列表（气泡外部）── */}
      {quickActions && quickActions.length > 0 && (
        <div className="flex flex-col gap-2 pl-1">
          {quickActions.map((action, idx) => (
            <div
              key={idx}
              className="group flex w-fit items-center gap-2 rounded-full border border-indigo-200 bg-white px-4 py-2 shadow-[0_1px_4px_rgba(79,70,229,0.12)] transition-all duration-200 hover:border-indigo-400 hover:bg-indigo-50 hover:shadow-[0_2px_8px_rgba(79,70,229,0.2)]"
            >
              <span className="text-indigo-400 transition-colors duration-200 group-hover:text-indigo-600">
                <ChatIcon />
              </span>
              <span className="text-[13px] font-medium text-indigo-700 transition-colors duration-200 group-hover:text-indigo-900">
                {action.text}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default QuickReplyCard;
