import React, { ReactNode } from "react";

import { BsInfoCircle } from "react-icons/bs";

import { cn } from "@/lib/utils";

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
  className?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

/**
 * 高级错误边界组件
 * 提供符合项目审美的降级 UI，支持局部隔离渲染错误
 */
export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("[ErrorBoundary] Caught Exception:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
    });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        if (React.isValidElement(this.props.fallback)) {
          return React.cloneElement(
            this.props.fallback as React.ReactElement<any>,
            {
              error: this.state.error,
              onReset: this.handleReset,
            },
          );
        }
        return this.props.fallback;
      }

      return (
        <div
          role="status"
          className={cn(
            "flex flex-col items-center justify-center p-6 text-center",
            "rounded-lg border border-amber-100 bg-amber-50/30",
            "transition-all duration-300",
            this.props.className,
          )}
        >
          <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-amber-100/50 text-amber-500">
            <BsInfoCircle className="h-4 w-4" />
          </div>

          <p className="text-sm font-medium text-amber-900/70">模块加载异常</p>

          {this.state.error && (
            <p className="mt-1 max-w-full break-all text-[10px] text-amber-600/50 opacity-80">
              {this.state.error.message}
            </p>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
