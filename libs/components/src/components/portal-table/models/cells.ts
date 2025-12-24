import type { TCell, TCellCheckBox, TCellIcon, TCellText } from '@comp/components/table/models/cells';
import type { QueryParam } from '@comp/components/portal-table/models/table';
import type { BaseColumnSetting } from '@comp/components/portal-table/models/columns';
import type { TColumnControl } from '@comp/components/portal-table/models/column-controls';
import type { TPortalRow } from '@comp/components/portal-table/models/rows';

export type TPortalCell<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = TCell<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>;

export type TPortalHeaderCellCommon = BaseColumnSetting & {
  width?: number;
  minWidth?: number;
  isLastVisibleCell?: boolean;
};

export type TPortalHeaderCellText<
  AllType extends string = never,
  TextType extends AllType = never,
  TextColorType extends AllType = never,
  TextAlignType extends AllType = never,
  PositionType extends AllType = never,
  PaddingType extends AllType = never,
  BorderType extends AllType = never,
  WidthType extends AllType = never,
> = TPortalHeaderCellCommon &
  TCellText<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType> & {
    controls?: Array<TColumnControl>;
    fullName?: string;
  };

export type TPortalHeaderCellIcon<
  AllType extends string = never,
  TextType extends AllType = never,
  TextColorType extends AllType = never,
  TextAlignType extends AllType = never,
  PositionType extends AllType = never,
  PaddingType extends AllType = never,
  BorderType extends AllType = never,
  WidthType extends AllType = never,
> = TPortalHeaderCellCommon &
  TCellIcon<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType> & {
    stubText?: string;
    controls?: Array<TColumnControl>;
  };

export type TPortalHeaderCellCheckBox<
  Model,
  AllType extends string = never,
  TextType extends AllType = never,
  TextColorType extends AllType = never,
  TextAlignType extends AllType = never,
  PositionType extends AllType = never,
  PaddingType extends AllType = never,
  BorderType extends AllType = never,
  WidthType extends AllType = never,
> = TPortalHeaderCellCommon &
  TCellCheckBox<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType> & {
    stubText?: string;
    controls?: Array<TColumnControl>;
    onCheck: (
      isChecked: boolean | null,
      rows: TPortalRow<
        Model,
        AllType,
        BorderType,
        PaddingType,
        PositionType,
        TextAlignType,
        TextColorType,
        TextType,
        WidthType
      >[],
    ) => TPortalRow<
      Model,
      AllType,
      BorderType,
      PaddingType,
      PositionType,
      TextAlignType,
      TextColorType,
      TextType,
      WidthType
    >[];
  };

export type TPortalHeaderCell<
  Model,
  AllType extends string = never,
  TextType extends AllType = never,
  TextColorType extends AllType = never,
  TextAlignType extends AllType = never,
  PositionType extends AllType = never,
  PaddingType extends AllType = never,
  BorderType extends AllType = never,
  WidthType extends AllType = never,
> =
  | TPortalHeaderCellText<
      AllType,
      BorderType,
      PaddingType,
      PositionType,
      TextAlignType,
      TextColorType,
      TextType,
      WidthType
    >
  | TPortalHeaderCellIcon<
      AllType,
      BorderType,
      PaddingType,
      PositionType,
      TextAlignType,
      TextColorType,
      TextType,
      WidthType
    >
  | TPortalHeaderCellCheckBox<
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

export type PortalTableBaseHeaderCellRef = {
  queryParams: QueryParam[];
};
