import * as echarts from "echarts";

import React, { useEffect, useMemo, useRef } from "react";

import { HiChevronRight } from "react-icons/hi";

import { IDisplayMarketTrendCard } from "../types";

interface IMarketTrendCardProps {
  payload: IDisplayMarketTrendCard;
}

/**
 * 1015: 行情卡片
 * 展示小区/商圈行情，包含柱状图（看房人数）和折线图（挂牌均价）
 */
const MarketTrendCard: React.FC<IMarketTrendCardProps> = ({ payload }) => {
  const { title, barChart, lineChart, actionUrl } = payload;
  const chartRef = useRef<HTMLDivElement>(null);
  const chartInstance = useRef<echarts.ECharts | null>(null);

  // 获取图表数据 - 使用 useMemo 优化
  const barSeries = useMemo(() => barChart?.seriesData?.[0], [barChart]);
  const lineSeries = useMemo(() => lineChart?.seriesData?.[0], [lineChart]);

  // 获取 X 轴数据（优先使用 lineChart 的，因为它通常更完整）
  const xAxisData = useMemo(
    () => (lineChart?.xAxis || barChart?.xAxis || []).map((item) => item.title),
    [lineChart, barChart],
  );

  // 初始化图表 - Hook 必须在所有条件渲染之前调用
  useEffect(() => {
    if (!chartRef.current) return;
    if (!barSeries && !lineSeries) return;
    if (!title) return;

    // 初始化 echarts 实例
    chartInstance.current = echarts.init(chartRef.current);

    const option: echarts.EChartsOption = {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
        },
      },
      legend: {
        data: [lineSeries?.name, barSeries?.name].filter((name): name is string => !!name),
        top: 0,
        left: "center",
        itemWidth: 12,
        itemHeight: 12,
        textStyle: {
          fontSize: 11,
          color: "#666",
        },
      },
      grid: {
        left: "3%",
        right: "3%",
        bottom: "3%",
        top: "45px",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: xAxisData,
        axisLabel: {
          fontSize: 10,
          color: "#999",
        },
        axisLine: {
          lineStyle: {
            color: "#E5E5E5",
          },
        },
        axisTick: {
          show: false,
        },
      },
      yAxis: [
        // 左侧 Y 轴 - 折线图（挂牌均价）
        {
          type: "value",
          position: "left",
          axisLabel: {
            fontSize: 10,
            color: "#999",
            formatter: (value: number) => `${value}`,
          },
          splitLine: {
            lineStyle: {
              color: "#F0F0F0",
              type: "dashed",
            },
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          min: lineChart?.yAxis?.[0]?.min,
          max: lineChart?.yAxis?.[0]?.max,
        },
        // 右侧 Y 轴 - 柱状图（看房人数）
        {
          type: "value",
          position: "right",
          axisLabel: {
            fontSize: 10,
            color: "#999",
          },
          splitLine: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          min: barChart?.yAxis?.[0]?.min,
          max: barChart?.yAxis?.[0]?.max,
        },
      ],
      series: [
        // 折线图
        ...(lineSeries
          ? [
              {
                name: lineSeries.name,
                type: "line" as const,
                data: lineSeries.data,
                yAxisIndex: 0,
                smooth: true,
                symbol: "circle",
                symbolSize: 6,
                lineStyle: {
                  color: lineSeries.colorInfo.color,
                  width: lineSeries.lineWidth || 2,
                },
                itemStyle: {
                  color: lineSeries.colorInfo.color,
                },
                areaStyle: lineSeries.isShadow
                  ? {
                      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: `${lineSeries.colorInfo.color}40` },
                        { offset: 1, color: `${lineSeries.colorInfo.color}05` },
                      ]),
                    }
                  : undefined,
              },
            ]
          : []),
        // 柱状图
        ...(barSeries
          ? [
              {
                name: barSeries.name,
                type: "bar" as const,
                data: barSeries.data,
                yAxisIndex: 1,
                barWidth: "40%",
                itemStyle: {
                  color: barSeries.isGradient
                    ? new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: barSeries.colorInfo.color },
                        { offset: 1, color: `${barSeries.colorInfo.color}60` },
                      ])
                    : barSeries.colorInfo.color,
                  borderRadius: [2, 2, 0, 0],
                },
              },
            ]
          : []),
      ],
    };

    chartInstance.current.setOption(option);

    // 清理函数
    return () => {
      chartInstance.current?.dispose();
    };
  }, [barSeries, lineSeries, xAxisData, barChart, lineChart, title]);

  // 防御性检查 - 必须在所有 Hook 之后
  if (!title) {
    return null;
  }

  return (
    <div className="w-[340px] overflow-hidden rounded-md bg-white shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
      {/* 标题区域 */}
      <div className="flex items-center justify-between px-4 py-3">
        <h3 className="text-[15px] font-bold text-gray-800">{title}</h3>
        {actionUrl && (
          <div className="flex items-center gap-0.5 text-[12px] text-[#0195FF]">
            <span>详情</span>
            <HiChevronRight className="h-3.5 w-3.5" />
          </div>
        )}
      </div>

      {/* 图例区域 - 显示最新值 */}
      <div className="flex items-center gap-4 px-4 pb-2">
        {lineSeries && (
          <div className="flex items-center gap-1.5">
            <div
              className="h-0.5 w-3 rounded-full"
              style={{ backgroundColor: lineSeries.colorInfo.color }}
            />
            <span className="text-[11px] text-gray-500">{lineSeries.name}</span>
            <span className="text-[16px] font-bold" style={{ color: lineSeries.colorInfo.color }}>
              {lineSeries.bubbleText}
            </span>
            <span className="text-[11px] text-gray-400">{lineSeries.bubbleUnit}</span>
          </div>
        )}
        {barSeries && (
          <div className="flex items-center gap-1.5">
            <div
              className="h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: barSeries.colorInfo.color }}
            />
            <span className="text-[11px] text-gray-500">{barSeries.name}</span>
            <span className="text-[16px] font-bold" style={{ color: barSeries.colorInfo.color }}>
              {barSeries.bubbleText}
            </span>
            <span className="text-[11px] text-gray-400">{barSeries.bubbleUnit}</span>
          </div>
        )}
      </div>

      {/* 图表区域 */}
      {barSeries || lineSeries ? (
        <div ref={chartRef} className="h-[160px] w-full px-2" />
      ) : (
        <div className="flex h-[160px] items-center justify-center text-[13px] text-gray-400">
          暂无图表数据
        </div>
      )}
    </div>
  );
};

export default MarketTrendCard;
