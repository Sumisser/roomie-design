import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const copyText = async (
  text: string,
  container?: HTMLElement,
): Promise<void> => {
  try {
    // 优先使用现代的 Clipboard API
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    // 兼容旧浏览器的方法，优化以支持在 drawer 等组件中使用
    const textArea = document.createElement("textarea");
    textArea.value = text;

    // 设置样式使其不可见但仍可选中
    textArea.style.position = "absolute";
    textArea.style.left = "-9999px";
    textArea.style.top = "-9999px";
    textArea.style.opacity = "0";
    textArea.style.pointerEvents = "none";
    textArea.style.zIndex = "-1";
    textArea.setAttribute("readonly", "");
    textArea.tabIndex = -1;

    // 优先添加到指定容器，如果没有则添加到 body
    const targetContainer = container || document.body;
    targetContainer.appendChild(textArea);

    // 使用 Range API 进行选择，这在更多场景下更可靠
    try {
      textArea.select();
      textArea.setSelectionRange(0, textArea.value.length);
    } catch {
      // 如果 select() 方法失败，使用 Range API
      const range = document.createRange();
      range.selectNodeContents(textArea);
      const selection = window.getSelection();
      if (selection) {
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }

    const successful = document.execCommand("copy");

    // 清理
    targetContainer.removeChild(textArea);

    // 清除选择状态
    const selection = window.getSelection();
    if (selection) {
      selection.removeAllRanges();
    }

    if (!successful) {
      throw new Error("复制命令执行失败");
    }
  } catch (error) {
    console.error("复制失败:", error);
    throw error;
  }
};
