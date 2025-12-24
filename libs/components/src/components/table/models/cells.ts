import type { VNode } from 'vue';
import type { ITextButtonProps } from '@comp/components/buttons/utils/models';
import type { IBaseInputProps } from '@comp/components/inputs/utils/models';
import type { IBaseTagProps } from '@comp/components/tags/utils/models';
import type { IconName } from '@comp/components/icons/utils/models';
import type { LinksStyles } from '@comp/components/app-link/utils/models';
import type { TCellModifier } from '@comp/components/table/models/modifiers';

export type TCell<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> =
  | TCellLink<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
  | TCellText<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
  | TCellButtons<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
  | TCellSearchSpan<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
  | TCellInput<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
  | TCellTag<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
  | TCellTexts<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
  | TCellIcon<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
  | TCellCustomRender<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
  | TCellCheckBox<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>;

export type TCellLink<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  type: 'link';
  title: string;
  href: string;
  linkStyle?: LinksStyles;
  isDisabled?: boolean;
  click?(): void;
} & TCellCommon<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType> &
  TCellOverflowText &
  Partial<TCellSearch>;

export type TCellText<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = { type: 'text'; text: string; value?: string } & TCellCommon<
  AllType,
  BorderType,
  PaddingType,
  PositionType,
  TextAlignType,
  TextColorType,
  TextType,
  WidthType
> &
  TCellOverflowText &
  Partial<TCellSearch>;

export type TCellButtons<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = { type: 'buttons'; buttons: TCellButton[] } & TCellCommon<
  AllType,
  BorderType,
  PaddingType,
  PositionType,
  TextAlignType,
  TextColorType,
  TextType,
  WidthType
>;

export type TCellButton = ITextButtonProps & {
  click(): void;
};

export type TCellSearchSpan<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = { type: 'search'; text: string } & TCellCommon<
  AllType,
  BorderType,
  PaddingType,
  PositionType,
  TextAlignType,
  TextColorType,
  TextType,
  WidthType
> &
  TCellOverflowText &
  TCellSearch;

export type TCellOverflowText = {
  maxLines?: number;
};

export type TCellSearch = {
  pattern: string;
};

export type TCellSpanText<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  type: 'text';
  text?: string;
  modifier?: TCellModifier<
    AllType,
    BorderType,
    PaddingType,
    PositionType,
    TextAlignType,
    TextColorType,
    TextType,
    WidthType
  >;
  value?: string;
};

export type TCellSpanLink<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  type: 'link';
  title: string;
  href: string;
  click?(): void;
  modifier?: TCellModifier<
    AllType,
    BorderType,
    PaddingType,
    PositionType,
    TextAlignType,
    TextColorType,
    TextType,
    WidthType
  >;
};
export type TCellSpan<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> =
  | TCellSpanText<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
  | TCellSpanLink<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>;

export type TCellCommon<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  modifier?: TCellModifier<
    AllType,
    BorderType,
    PaddingType,
    PositionType,
    TextAlignType,
    TextColorType,
    TextType,
    WidthType
  >;
  rowspan?: number;
  colspan?: number;
};

export type TCellTexts<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  type: 'texts';
  spans: TCellSpan<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>[];
} & TCellCommon<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>;

export type TCellInput<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = { type: 'input'; input: IBaseInputProps } & TCellCommon<
  AllType,
  BorderType,
  PaddingType,
  PositionType,
  TextAlignType,
  TextColorType,
  TextType,
  WidthType
>;

export type TCellTag<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = { type: 'tag'; tag: IBaseTagProps } & TCellCommon<
  AllType,
  BorderType,
  PaddingType,
  PositionType,
  TextAlignType,
  TextColorType,
  TextType,
  WidthType
>;

export type TCellIcon<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = { type: 'icon'; icon: IconName; size?: number } & TCellCommon<
  AllType,
  BorderType,
  PaddingType,
  PositionType,
  TextAlignType,
  TextColorType,
  TextType,
  WidthType
>;

export type TCellCustomRender<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = { type: 'render'; nodeRender: VNode } & TCellCommon<
  AllType,
  BorderType,
  PaddingType,
  PositionType,
  TextAlignType,
  TextColorType,
  TextType,
  WidthType
>;

export type TCellCheckBox<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  type: 'checkBox';
  isChecked: boolean | null;
} & TCellCommon<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>;

export type THeaderCell<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = { text: string } & TCellCommon<
  AllType,
  BorderType,
  PaddingType,
  PositionType,
  TextAlignType,
  TextColorType,
  TextType,
  WidthType
>;

export type TCellSorted<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = TCell<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType> & {
  sortingIndex: number;
  beforeSortIndex: number;
};
