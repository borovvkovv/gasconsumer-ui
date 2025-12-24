import type { TTabBase } from '@comp/components/tab-data/utils/models';
import type { LineSkeletonProps } from '@comp/components/skeletons/utils/models';
import type { TTableModifier } from '@comp/components/table/models/modifiers';
import type { THeaderRow, TRow, TTableModelRows } from '@comp/components/table/models/rows';

export type TTableBase<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  header:
    | THeaderRow<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
    | THeaderRow<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>[];
  modifier?: TTableModifier<AllType, TextType, TextColorType, WidthType>;
  isHeaderSticky?: boolean;
  isColumnSticky?: boolean;
};

export type TTableData<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = TTableBase<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType> & {
  rows: TRow<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>[];
};

export type TTableModel<
  Model extends unknown,
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = TTableBase<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType> & {
  rows: TTableModelRows<
    Model,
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

export type TTabTable<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = TTabBase<
  TTableData<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>
>;

export interface BaseAppTableProps {
  isLoading: boolean;
  loadingConfig?: LineSkeletonProps;
  showNoDataStub?: boolean;
  noDataStubTexts?: string[];
  noDataStubHeight?: number;
  stickyHeaderStubContainer?: HTMLElement;
}

export interface AppTableProps<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> extends BaseAppTableProps {
  modelValue: TTableData<
    AllType,
    BorderType,
    PaddingType,
    PositionType,
    TextAlignType,
    TextColorType,
    TextType,
    WidthType
  > | null;
}

export interface AppTableModelProps<
  Model,
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> extends BaseAppTableProps {
  modelValue: TTableModel<
    Model,
    AllType,
    BorderType,
    PaddingType,
    PositionType,
    TextAlignType,
    TextColorType,
    TextType,
    WidthType
  >;
}
