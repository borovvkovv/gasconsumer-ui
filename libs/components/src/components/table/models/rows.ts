import type { TCell, THeaderCell } from '@comp/components/table/models/cells';
import type { TRowModifier } from '@comp/components/table/models/modifiers';

export type TRow<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  cells: TCell<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>[];
  modifier?: TRowModifier<AllType, TextType, TextColorType>;
};

export type THeaderRow<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  cells: THeaderCell<
    AllType,
    BorderType,
    PaddingType,
    PositionType,
    TextAlignType,
    TextColorType,
    TextType,
    WidthType
  >[];
  modifier?: TRowModifier<AllType, TextType, TextColorType>;
};

export type TTableModelRows<
  Model extends unknown,
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  rowFactory: (
    modelItem: Model,
    rowIndex?: number,
  ) => TRow<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>;
  model: Model[];
  modelChanges: (
    row: TRow<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>,
  ) => Model;
};
