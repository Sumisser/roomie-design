import React, { useState } from 'react';

import { BsExclamationCircle, BsImages, BsInfoCircle } from 'react-icons/bs';

import {
  IBusinessAlertPayload,
  ICharacterizedHintPayload,
  IGeneralDynamicCardPayload,
  IHotSaleCardPayload,
  IHouseCardPayload,
  IMultiImageCardPayload,
  IRichTextCardPayload,
  ISimpleLinkCardPayload,
  ISystemHintPayload,
  IUniversalCardPayload,
} from './types';

/**
 * -7: 系统提示消息
 */
export const SystemHintCard: React.FC<{ payload: ISystemHintPayload }> = ({ payload }) => (
  <div className="w-fit max-w-sm break-all rounded-xl bg-gray-200 px-6 py-1 text-center text-xs text-gray-600">
    <div
      dangerouslySetInnerHTML={{ __html: payload.notice }}
      className="[&>a]:text-blue-500 [&>a]:hover:text-blue-600"
    />
  </div>
);

/**
 * 124: 角色化提示消息
 */
export const CharacterizedHintCard: React.FC<{ payload: ICharacterizedHintPayload }> = ({
  payload,
}) => (
  <div className="w-fit max-w-sm break-all rounded-xl bg-gray-200 px-6 py-1 text-center text-xs text-gray-600">
    <div
      dangerouslySetInnerHTML={{ __html: payload.receiver_content }}
      className="[&>a]:text-blue-500 [&>a]:hover:text-blue-600 [&>h3]:font-bold"
    />
  </div>
);

/**
 * 99: 图文封面卡片
 */
export const HotSaleCard: React.FC<{ payload: IHotSaleCardPayload }> = ({ payload }) => (
  <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
    <img src={payload.coverUrl} className="h-40 w-full object-cover" alt="封面" />
    <div className="p-3">
      <h4 className="mb-1 line-clamp-1 text-sm font-bold text-gray-900">{payload.title}</h4>
      <p className="line-clamp-2 text-xs leading-normal text-gray-500">{payload.content}</p>
    </div>
  </div>
);

/**
 * 211: 多图卡片
 */
export const MultiImageCard: React.FC<{ payload: IMultiImageCardPayload }> = ({ payload }) => (
  <div className="w-[280px] rounded-md border border-gray-100 bg-white p-2 shadow-sm">
    <div className="mb-2 flex items-center gap-1.5 px-1 text-gray-400">
      <BsImages size={13} />
      <span className="text-[10px] font-medium uppercase tracking-tight">
        精选图片 / {payload.images?.length || 0}
      </span>
    </div>
    <div className="grid grid-cols-2 gap-1">
      {payload.images?.slice(0, 4).map((img, i) => (
        <div key={i} className="relative aspect-square overflow-hidden rounded-sm bg-gray-50">
          <img src={img} className="h-full w-full object-cover" alt="img" />
          {i === 3 && payload.images.length > 4 && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-xs font-bold text-white backdrop-blur-[1px]">
              +{payload.images.length - 4}
            </div>
          )}
        </div>
      ))}
    </div>
  </div>
);

/**
 * 310: 带图富文本卡片
 */
export const RichTextCard: React.FC<{ payload: IRichTextCardPayload }> = ({ payload }) => (
  <div className="w-[280px] rounded-md border border-gray-100 bg-white p-4 shadow-sm">
    <h4 className="mb-2 text-sm font-bold leading-tight text-gray-900">{payload.title}</h4>
    <div className="flex gap-3">
      <div className="flex-1">
        <p className="line-clamp-4 text-xs italic leading-relaxed text-gray-500">
          {payload.content}
        </p>
      </div>
      {payload.images?.[0] && (
        <img
          src={payload.images[0]}
          className="h-16 w-16 rounded-md object-cover shadow-sm"
          alt="pic"
        />
      )}
    </div>
  </div>
);

/**
 * 320: 简单链接卡片 - 表现为普通文本消息样式
 */
export const SimpleLinkCard: React.FC<{ payload: ISimpleLinkCardPayload }> = ({ payload }) => (
  <div className="w-fit max-w-[320px] overflow-hidden whitespace-pre-wrap break-words break-all rounded-md px-3 py-2 text-[#3D3D3D]">
    <a
      href={payload.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-blue-600 underline decoration-blue-400/50 underline-offset-4 transition-colors hover:text-blue-700 hover:decoration-blue-700"
    >
      {payload.url}
    </a>
  </div>
);

/**
 * 330: 通用动态卡片消息
 */
export const GeneralDynamicCard: React.FC<{ payload: IGeneralDynamicCardPayload }> = ({
  payload,
}) => {
  const { desc, push_content } = payload;
  const displayDesc = desc || push_content || '通用动态卡片消息';

  return (
    <div className="w-fit max-w-[300px] rounded-md border border-gray-100 bg-white p-2.5 shadow-sm">
      <div className="text-[13px] leading-snug text-gray-800">[{displayDesc}]</div>
    </div>
  );
};

/**
 * 331: 通用型复杂业务卡片 - 纯净排布版
 */
export const UniversalCard: React.FC<{ payload: IUniversalCardPayload }> = ({ payload }) => {
  const { uiModel, desc } = payload;
  const subContent = desc?.replace(/\[\[|\]\]/g, '');

  // 类型断言以支持扩展字段
  const extendedModel = uiModel as typeof uiModel & {
    simpleCalculation?: { title?: string; action?: { title: string } };
    calculationResult?: { title?: string; subTitle?: string };
  };

  // 0. 计算结果卡片 (有 calculationResult)
  if (extendedModel.calculationResult) {
    const result = extendedModel.calculationResult;
    return (
      <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white p-4 shadow-sm">
        <span className="mb-2 inline-block rounded bg-blue-50 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-blue-500">
          贷款计算结果
        </span>
        <h4 className="text-sm font-bold leading-relaxed text-gray-800">
          {result.title || '计算结果'}
        </h4>
        {result.subTitle && (
          <p className="mt-1 text-xs leading-relaxed text-gray-500">{result.subTitle}</p>
        )}
        {subContent && (
          <div className="mt-3 flex justify-end">
            <span className="text-[10px] font-medium text-gray-300">{subContent}</span>
          </div>
        )}
      </div>
    );
  }

  // 0.1 贷款计算器表单卡片 (有 simpleCalculation)
  if (extendedModel.simpleCalculation) {
    const calc = extendedModel.simpleCalculation;
    return (
      <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white p-4 shadow-sm">
        <span className="mb-2 inline-block rounded bg-blue-50 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-blue-500">
          贷款计算器
        </span>
        <h4 className="text-sm font-bold leading-relaxed text-gray-800">
          {calc.title || '贷款计算'}
        </h4>
        {calc.action?.title && (
          <p className="mt-1 text-xs leading-relaxed text-gray-500">{calc.action.title}</p>
        )}
        {subContent && (
          <div className="mt-3 flex justify-end">
            <span className="text-[10px] font-medium text-gray-300">{subContent}</span>
          </div>
        )}
      </div>
    );
  }

  // 1. 判断是否为旧版纯净排布 (有 content1)
  if (uiModel.content1) {
    return (
      <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
        <div className="flex gap-3 p-4">
          <div className="min-w-0 flex-1">
            <h4 className="mb-1 line-clamp-1 text-[13px] font-bold leading-tight text-gray-900">
              {uiModel.content1}
            </h4>
            <p className="mb-2 text-[11px] font-bold tracking-tight text-gray-500">
              {uiModel.content2}
            </p>
            <div className="mb-2 h-px w-4 bg-gray-100" />
            <p className="line-clamp-2 text-[11px] leading-relaxed text-gray-400">
              {uiModel.content3}
            </p>
          </div>
          {uiModel.images?.[0] && (
            <div className="h-16 w-16 flex-shrink-0 overflow-hidden rounded-md border border-gray-50 bg-gray-50">
              <img src={uiModel.images[0]} className="h-full w-full object-cover" alt="图" />
            </div>
          )}
        </div>
        <div className="flex justify-end px-4 pb-3">
          <span className="text-[9px] font-medium tracking-tighter text-gray-200">
            {subContent}
          </span>
        </div>
      </div>
    );
  }

  // 提取嵌套数据 (兼容 uiModel.data)
  let data: any = uiModel;
  if (uiModel.data) {
    if (typeof uiModel.data === 'string') {
      try {
        data = JSON.parse(uiModel.data);
      } catch (e) {
        console.warn('Parse uiModel.data failed', e);
        data = uiModel;
      }
    } else {
      data = uiModel.data;
    }
  }

  const fieldList = data.fieldList || uiModel.fieldList;
  const calculationBtn = data.calculationBtn || uiModel.calculationBtn;
  const addBtn = data.addBtn || uiModel.addBtn;

  // 2. 新版复杂业务卡片 (有 fieldList)
  if (fieldList) {
    return (
      <div className="w-[280px] overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:shadow-md">
        <div className="p-4">
          {/* Header */}
          <div className="mb-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-[15px] font-bold leading-snug text-gray-900">
                  {uiModel.title}
                </h4>
                {uiModel.subTitle && (
                  <p className="mt-1 text-xs leading-relaxed text-gray-500">{uiModel.subTitle}</p>
                )}
              </div>
              {uiModel.imageUrl && (
                <img
                  src={uiModel.imageUrl}
                  alt=""
                  className="h-10 w-10 flex-shrink-0 rounded-md bg-gray-50 object-cover shadow-sm"
                />
              )}
            </div>
          </div>

          {/* Fields Grid */}
          <div className="mb-4 grid grid-cols-2 gap-3 rounded-md bg-gray-50/80 p-3">
            {fieldList.map((field: any, idx: number) => (
              <div key={idx} className="flex min-w-0 flex-col">
                <div className="flex items-center gap-1">
                  <span
                    className="truncate text-[11px] text-gray-500 text-opacity-80"
                    title={field.name}
                  >
                    {field.name}
                  </span>
                  {field.tip && (
                    <BsInfoCircle size={10} className="text-gray-400" title={field.tip} />
                  )}
                </div>
                <div className="mt-0.5 flex min-w-0 items-baseline gap-1">
                  <span
                    className="truncate text-[15px] font-bold text-gray-900"
                    title={field.value}
                  >
                    {field.value}
                  </span>
                  {field.unit && (
                    <span className="flex-shrink-0 rounded bg-gray-200/50 px-0.5 text-[10px] text-gray-500">
                      {field.unit}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2.5">
            {/* Primary Action - Calculation */}
            {calculationBtn && (
              <div
                className="flex w-full cursor-pointer items-center justify-center rounded-md bg-gradient-to-r from-blue-500 to-blue-600 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:from-blue-600 hover:to-blue-700 active:scale-[0.98]"
                onClick={() => {
                  if (calculationBtn?.actionUrl) {
                    window.open(calculationBtn.actionUrl, '_blank');
                  }
                }}
              >
                {calculationBtn.title}
              </div>
            )}

            {/* Secondary Action - Add Info */}
            {addBtn && addBtn.title && (
              <div
                className="flex w-full cursor-pointer items-center justify-center rounded-md border border-gray-200 bg-white py-2.5 text-xs font-bold text-gray-600 shadow-sm transition-all hover:bg-gray-50 hover:text-gray-900 active:scale-[0.98]"
                onClick={() => {
                  if (addBtn?.actionUrl) {
                    window.open(addBtn.actionUrl, '_blank');
                  }
                }}
              >
                {addBtn.title}
              </div>
            )}
          </div>
        </div>

        {/* Footer info (optional) */}
        {subContent && (
          <div className="border-t border-gray-50 bg-gray-50/30 px-4 py-2.5 text-right">
            <span className="text-[10px] font-medium text-gray-400">{subContent}</span>
          </div>
        )}
      </div>
    );
  }

  // 3. 税费计算/房源相关卡片 (有 header)
  if (uiModel.header) {
    return (
      <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
        {/* Banner (Optional) */}
        {uiModel.header.bannerUrl && (
          <img src={uiModel.header.bannerUrl} className="h-32 w-full object-cover" alt="banner" />
        )}

        <div className="p-4">
          {/* Header Text */}
          <div className="mb-3">
            <h4 className="mb-1 text-sm font-bold text-gray-900">{uiModel.header.title}</h4>
            {uiModel.header.subtitle && (
              <p className="text-xs leading-snug text-gray-500">{uiModel.header.subtitle}</p>
            )}
          </div>

          {/* Property Info */}
          {uiModel.propertyInfo && (
            <div className="mb-4 flex gap-3 rounded-md border border-gray-50 bg-gray-50 p-2.5">
              {uiModel.propertyInfo.thumbnail ? (
                <img
                  src={uiModel.propertyInfo.thumbnail}
                  className="h-16 w-20 flex-shrink-0 rounded bg-gray-200 object-cover"
                  alt="house"
                />
              ) : (
                <div className="flex h-16 w-20 flex-shrink-0 items-center justify-center rounded bg-gray-200 text-xs text-gray-400">
                  暂无图
                </div>
              )}
              <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                <h5 className="mb-1 truncate text-xs font-bold leading-tight text-gray-800">
                  {uiModel.propertyInfo.name}
                </h5>
                <div>
                  <div className="flex items-baseline gap-0.5 text-red-500">
                    <span className="text-sm font-bold">{uiModel.propertyInfo.totalPrice}</span>
                    <span className="text-xs">{uiModel.propertyInfo.totalUnit}</span>
                  </div>
                  <div className="truncate text-[10px] text-gray-400">
                    {uiModel.propertyInfo.avgPrice}
                    {uiModel.propertyInfo.avgUnit}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          {uiModel.actions?.primaryButton && (
            <div className="flex w-full items-center justify-center rounded-md bg-blue-500 py-2 text-xs font-semibold text-white opacity-90 shadow-sm">
              {uiModel.actions.primaryButton.text}
            </div>
          )}
        </div>

        {/* Footer info (optional) */}
        {subContent && (
          <div className="border-t border-gray-50 px-3 py-2 text-right">
            <span className="text-[10px] text-gray-300">{subContent}</span>
          </div>
        )}
      </div>
    );
  }

  // 4. 只有基本信息的房源/商品卡片 (无 fieldList 但有 title/coverPic 等)
  if (uiModel.title && (uiModel.totalPrice || uiModel.coverPic)) {
    return (
      <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md">
        {uiModel.coverPic && (
          <img src={uiModel.coverPic} className="h-40 w-full object-cover" alt="cover" />
        )}
        <div className="p-3">
          <h4 className="mb-2 text-sm font-bold leading-snug text-gray-900">{uiModel.title}</h4>

          {uiModel.totalPrice && (
            <div className="flex items-baseline gap-0.5 text-red-500">
              <span className="text-base font-bold">{uiModel.totalPrice}</span>
              {uiModel.totalPriceUnit && <span className="text-xs">{uiModel.totalPriceUnit}</span>}
            </div>
          )}

          {/* 其他信息展示 */}
          {uiModel.subTitle && <p className="mt-1 text-xs text-gray-500">{uiModel.subTitle}</p>}

          {/* 右下角来源或描述 */}
          {subContent && (
            <div className="mt-3 flex justify-end border-t border-gray-50 pt-2 text-right">
              <span className="text-[10px] font-medium text-gray-300">{subContent}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Fallback: 如果没有匹配的 uiModel 结构
  const fallbackDesc = desc || '通用型卡片消息';
  const displayScheme = (payload as any).scheme || payload.nativeScheme || payload.webScheme;

  return (
    <div className="w-fit max-w-[300px] rounded-md border border-gray-100 bg-white p-2.5 shadow-sm">
      <div className="text-[13px] leading-snug text-gray-800">[{fallbackDesc}]</div>
      {displayScheme && (
        <div className="mt-1 break-all font-mono text-[10px] leading-relaxed text-gray-400">
          {displayScheme}
        </div>
      )}
    </div>
  );
};

/**
 * 120: HTML 消息
 */
export const HtmlMessage: React.FC<{ payload: string }> = ({ payload }) => (
  <div className="w-fit max-w-[320px]">
    <style>{`
      .rich-text-content h1 { font-size: 2em; font-weight: bold; margin: 0.67em 0; }
      .rich-text-content h2 { font-size: 1.5em; font-weight: bold; margin: 0.83em 0; }
      .rich-text-content h3 { font-size: 1.17em; font-weight: bold; margin: 1em 0; }
      .rich-text-content h4 { font-size: 1em; font-weight: bold; margin: 1.33em 0; }
      .rich-text-content h5 { font-size: 0.83em; font-weight: bold; margin: 1.67em 0; }
      .rich-text-content h6 { font-size: 0.67em; font-weight: bold; margin: 2.33em 0; }
      .rich-text-content p { margin: 1em 0; }
      .rich-text-content ul { list-style: disc; padding-left: 20px; margin: 1em 0; }
      .rich-text-content ol { list-style: decimal; padding-left: 20px; margin: 1em 0; }
      .rich-text-content li { margin: 0.5em 0; }
      .rich-text-content a { color: blue; text-decoration: underline; }
      .rich-text-content blockquote { margin: 1em 40px; border-left: 4px solid #ccc; padding-left: 10px; }
      .rich-text-content strong, .rich-text-content b { font-weight: bold; }
      .rich-text-content em, .rich-text-content i { font-style: italic; }
      .rich-text-content img { max-width: 100%; height: auto; }
    `}</style>
    {/* 警示提示条 */}
    <div className="flex items-center gap-1.5 rounded-t-lg border border-b-0 border-gray-200 bg-gray-50 px-3 py-1.5">
      <BsExclamationCircle className="h-3 w-3 flex-shrink-0 text-amber-500" />
      <span className="text-[10px] font-medium text-gray-500">外部富文本内容</span>
      <span className="text-[10px] text-gray-300">·</span>
      <span className="text-[10px] text-gray-400">仅供参考</span>
    </div>

    {/* HTML 渲染容器 */}
    <div
      className="rich-text-content overflow-hidden rounded-b-lg border border-gray-200 bg-white p-3 text-sm text-gray-800 shadow-sm"
      dangerouslySetInnerHTML={{ __html: payload }}
    />
  </div>
);

/**
 * 121: 菜单交互卡片 - 纯展示版
 */
export const MenuCard: React.FC<{ payload: any }> = ({ payload }) => {
  return (
    <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
      <div className="border-b border-gray-50 p-4">
        <div
          className="mb-1 text-sm font-bold leading-snug text-gray-900"
          dangerouslySetInnerHTML={{ __html: payload.content || '' }}
        />
        <p className="text-xs text-gray-400">{payload.desc}</p>
      </div>
      <div className="flex flex-col">
        {payload.menus?.map((menu: any, idx: number) => (
          <div
            key={idx}
            className="border-b border-gray-50 px-4 py-2.5 text-center text-xs font-medium text-gray-600 last:border-0"
          >
            {menu.name}
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * 122: 群邀请/名片
 */
export const GroupInvitationCard: React.FC<{ payload: any }> = ({ payload }) => (
  <div className="flex w-[280px] items-center gap-3 overflow-hidden rounded-md border border-gray-100 bg-white p-3 shadow-sm">
    <img
      src={payload.avatar}
      className="h-10 w-10 flex-shrink-0 rounded bg-gray-100"
      alt="avatar"
    />
    <div className="min-w-0 flex-1">
      <h4 className="mb-0.5 truncate text-sm font-bold text-gray-900">{payload.name}</h4>
      <p className="truncate text-xs text-gray-500">{payload.content}</p>
    </div>
  </div>
);

/**
 * 125: 装修/营销卡片
 */
export const DecorationCard: React.FC<{ payload: any }> = ({ payload }) => {
  // 类似于 330 的逻辑，如果是版本升级提示，尝试取 push_content

  return (
    <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
      <img src={payload.image_url} className="h-32 w-full object-cover" alt="cover" />
      <div className="p-3">
        <h4 className="mb-1 text-[13px] font-bold leading-tight text-gray-900">
          {payload.text_title}
        </h4>
        <p className="mb-0.5 text-xs leading-tight text-gray-500">{payload.text_content1}</p>
        <p className="text-xs leading-tight text-gray-500">{payload.text_content2}</p>

        {/* 如果 push_content 与文本内容不重复且有价值，可以展示，但在 125 结构中通常 text_content 够了 */}
      </div>
    </div>
  );
};

/**
 * 600: 推荐卡片
 */
export const RecommendationCard: React.FC<{ payload: any }> = ({ payload }) => (
  <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
    <div className="relative h-32 w-full overflow-hidden">
      <img
        src={payload.content?.communityImageUrl}
        className="h-full w-full object-cover"
        alt="图"
      />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
        <h4 className="truncate text-sm font-bold text-white">{payload.content?.communityTitle}</h4>
      </div>
    </div>

    <div className="p-3">
      <div className="mb-2 flex items-center justify-between text-xs text-gray-500">
        <span>
          {payload.content.districtName} {payload.content.bizCircleName}
        </span>
        {payload.content?.onSaleCount && (
          <span className="font-medium text-gray-900">{payload.content.onSaleCount}套在售</span>
        )}
      </div>
      {/* 提示语移到底部 */}
      {payload.desc && (
        <p className="mt-2 border-t border-gray-50 pt-2 text-[10px] text-gray-400">
          {payload.desc}
        </p>
      )}
    </div>
  </div>
);

/**
 * 601: 业务提示
 */
export const BusinessAlertCard: React.FC<{ payload: IBusinessAlertPayload }> = ({ payload }) => {
  let contentData: any = {};
  try {
    contentData =
      typeof payload.content === 'string' ? JSON.parse(payload.content) : payload.content;
  } catch {
    contentData = {};
  }

  // 从内容中提取最有价值的信息展示
  const title = contentData?.communityTitle || '业务详情';
  const img = contentData?.communityImageUrl;

  return (
    <div className="flex w-[280px] gap-3 overflow-hidden rounded-md border border-gray-100 bg-white p-3 shadow-sm">
      <div className="min-w-0 flex-1">
        <div className="mb-1 text-[10px] text-gray-400">业务提醒</div>
        <h4 className="line-clamp-2 text-[13px] font-bold leading-tight text-gray-900">{title}</h4>
        {contentData?.onSaleCount && (
          <p className="mt-1 text-[11px] text-gray-500">{contentData?.onSaleCount}套在售</p>
        )}
      </div>
      {img && (
        <img
          src={img}
          className="h-16 w-16 flex-shrink-0 rounded border border-gray-50 bg-gray-50 object-cover"
          alt="图"
        />
      )}
    </div>
  );
};

/**
 * 804: AI 助手 / 房价智能提示
 * 支持两种数据结构：
 * 1. 旧版：answer[].payload (JSON string: {text: "..."})
 * 2. 新版：answer[].text (直接字符串) + answer[].confidence (置信度)
 */
export const AiAssistantCard: React.FC<{ payload: any }> = ({ payload }) => {
  // 解析答案文本，兼容新旧版本
  const getAnswerText = (ans: any): string => {
    // 新版结构：直接使用 text 字段
    if (ans.text) {
      return ans.text;
    }
    // 旧版结构：从 payload JSON 中解析
    if (ans.payload) {
      try {
        const json = JSON.parse(ans.payload);
        return json.text || ans.payload;
      } catch {
        return ans.payload;
      }
    }
    // 兜底：使用 desc
    return ans.desc || '';
  };

  // 判断是否为新版房价智能提示卡片（有 tail 或 answer[0].confidence）
  const isPriceCard =
    payload.tail || payload.type === 'price' || payload.answer?.[0]?.confidence !== undefined;

  return (
    <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white shadow-sm">
      {/* 头部区域 */}
      <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/50 px-3 py-2">
        <div className="flex items-center gap-2">
          {payload.icon && (
            <img src={payload.icon} className="h-4 w-4 rounded object-cover" alt="ai" />
          )}
          <span className="text-xs font-bold text-gray-600">{payload.label || '智能助手'}</span>
        </div>
        {/* 新版：显示单位说明（tail） */}
        {payload.tail && <span className="text-[10px] text-gray-400">{payload.tail}</span>}
      </div>

      <div className="p-3">
        {/* 提示信息 */}
        <p className="mb-3 text-xs text-gray-400">{payload.tips}</p>

        {/* 答案列表 */}
        <div className="space-y-2">
          {payload.answer?.map((ans: any, idx: number) => {
            const ansText = getAnswerText(ans);
            const confidence = ans.confidence;

            return (
              <div key={idx} className="flex items-start gap-2 text-[13px]">
                <div className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
                <div className="flex flex-1 items-center justify-between gap-2">
                  <span className="font-medium leading-relaxed text-gray-800">{ansText}</span>
                  {/* 新版：显示置信度 */}
                  {isPriceCard && confidence !== undefined && (
                    <span
                      className={`flex-shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium ${
                        confidence >= 0.9
                          ? 'bg-green-50 text-green-600'
                          : confidence >= 0.7
                            ? 'bg-yellow-50 text-yellow-600'
                            : 'bg-gray-50 text-gray-500'
                      }`}
                    >
                      {Math.round(confidence * 100)}%
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* 底部描述 */}
        <div className="mt-3 border-t border-gray-50 pt-2 text-right">
          <span className="text-[10px] text-gray-300">{payload.desc}</span>
        </div>
      </div>
    </div>
  );
};

/**
 * 1,2,3: 房源卡片 (通用)
 */
export const HouseCard: React.FC<{ payload: IHouseCardPayload }> = ({ payload }) => {
  const [imgError, setImgError] = useState(false);
  const {
    houseImgUrl,
    houseName,
    lineText1,
    lineText2,
    lineText3,
    houseBedroomCount,
    houseHallCount,
    area,
    orientation,
    price,
    houseType,
    isPriceNotOnly,
  } = payload;

  // 生成展示行内容
  const getLine1 = () => {
    if (lineText1) return lineText1;
    const parts = [];
    if (houseBedroomCount) parts.push(`${houseBedroomCount}室`);
    if (houseHallCount) parts.push(`${houseHallCount}厅`);
    if (area) parts.push(`${area}㎡`);
    if (orientation) parts.push(orientation);
    return parts.join(' / ');
  };

  const getLine2 = () => {
    if (lineText2) return lineText2;
    if (price === undefined || price === null) return null;

    // 二手房 (类型1) 通常是总价(万)，租房通常是元/月
    const isRent = houseType === 2 || houseType === 3;
    const priceVal = isRent ? price : (price / 10000).toFixed(0);
    const unit = isRent ? '元/月' : '万';
    const suffix = isPriceNotOnly === 1 ? '起' : '';

    return (
      <div className="flex items-baseline gap-0.5 text-red-500">
        <span className="text-base font-bold">{priceVal}</span>
        <span className="text-xs">{unit}</span>
        {suffix && <span className="ml-0.5 text-[10px]">{suffix}</span>}
      </div>
    );
  };

  const getTypeLabel = () => {
    const types: Record<number, string> = {
      1: '二手房',
      2: '租房',
      3: '租房',
      4: '旅居',
    };
    return types[houseType || 1] || '房源';
  };
  return (
    <div className="w-[280px] overflow-hidden rounded-lg border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-gray-50">
        {!imgError && houseImgUrl ? (
          <img
            src={houseImgUrl}
            className="h-full w-full object-cover"
            alt="house"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-gray-400">
            <BsImages size={40} className="mb-2 opacity-20" />
            <span className="text-[10px] font-medium opacity-40">暂无图片</span>
          </div>
        )}
      </div>
      <div className="p-3">
        <h4 className="mb-2 line-clamp-2 text-[14px] font-bold leading-tight text-gray-900">
          {houseName}
        </h4>

        <div className="space-y-1.5">
          <p className="truncate text-[12px] text-gray-400">{getLine1()}</p>
          {getLine2()}
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-gray-50 pt-2.5">
          <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-400">
            {getTypeLabel()}
          </span>
          <span className="text-[10px] text-gray-300">
            {lineText3 || (payload.desc?.includes('兼容') ? '' : payload.desc)}
          </span>
        </div>
      </div>
    </div>
  );
};

/**
 * 5: 开放日卡片
 */
export const OpenDayCard: React.FC<{ payload: any }> = ({ payload }) => {
  const formatTime = (ts: number) => {
    if (!ts) return '';
    const date = new Date(ts);
    const M = date.getMonth() + 1;
    const D = date.getDate();
    const h = date.getHours().toString().padStart(2, '0');
    const m = date.getMinutes().toString().padStart(2, '0');
    return `${M}月${D}日 ${h}:${m}`;
  };

  const timeRange = `${formatTime(payload.startTime)} - ${formatTime(payload.endTime)}`;

  return (
    <div className="w-[280px] overflow-hidden rounded-md border border-gray-100 bg-white p-4 shadow-sm">
      <div className="mb-3 border-b border-gray-50 pb-2">
        <h4 className="mb-1 text-sm font-bold text-gray-900">{payload.title}</h4>
        <p className="text-xs text-gray-500">{payload.address}</p>
      </div>

      <div className="mb-2 flex items-center gap-2 text-xs text-gray-600">
        <span className="rounded bg-gray-100 px-1.5 py-0.5 font-medium text-gray-500">时间</span>
        <span>{timeRange}</span>
      </div>

      {payload.houseCount && (
        <div className="mb-2 flex items-center gap-2 text-xs text-gray-600">
          <span className="rounded bg-gray-100 px-1.5 py-0.5 font-medium text-gray-500">房源</span>
          <span>共{payload.houseCount}套</span>
        </div>
      )}
    </div>
  );
};
