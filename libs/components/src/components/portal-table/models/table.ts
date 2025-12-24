import type { LocationQueryValueRaw } from 'vue-router';
import type { TPortalHeaderRow, TPortalRow } from '@comp/components/portal-table/models/rows';
import type { BaseAppTableProps, TTableBase } from '@comp/components/table/models/table';
import type { PortalTableBaseHeaderCellRef } from '@comp/components/portal-table/models/cells';

export const DEFAULT_MIN_WIDTH_PX = 40;
export const PORTAL_TABLE_COLUMN_THROTTLE_DRAGGING_MS = 5;

export type TPortalBase<
  Model,
  AllType extends string = never,
  TextType extends AllType = never,
  TextColorType extends AllType = never,
  TextAlignType extends AllType = never,
  PositionType extends AllType = never,
  PaddingType extends AllType = never,
  BorderType extends AllType = never,
  WidthType extends AllType = never,
> = Omit<
  TTableBase<AllType, BorderType, PaddingType, PositionType, TextAlignType, TextColorType, TextType, WidthType>,
  'header'
> & {
  header: TPortalHeaderRow<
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

export type TPortalData<
  Model,
  AllType extends string = never,
  TextType extends AllType = never,
  TextColorType extends AllType = never,
  TextAlignType extends AllType = never,
  PositionType extends AllType = never,
  PaddingType extends AllType = never,
  BorderType extends AllType = never,
  WidthType extends AllType = never,
> = TPortalBase<
  Model,
  AllType,
  BorderType,
  PaddingType,
  PositionType,
  TextAlignType,
  TextColorType,
  TextType,
  WidthType
> & {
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
  >[];
};

export interface BasePortalTableProps extends BaseAppTableProps {}

export interface PortalTableProps<
  Model,
  AllType extends string = never,
  TextType extends AllType = never,
  TextColorType extends AllType = never,
  TextAlignType extends AllType = never,
  PositionType extends AllType = never,
  PaddingType extends AllType = never,
  BorderType extends AllType = never,
  WidthType extends AllType = never,
> extends BasePortalTableProps {
  modelValue: TPortalData<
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
  tableContainer?: HTMLElement;
}

export type QueryParam = {
  key: string;
  value: LocationQueryValueRaw | LocationQueryValueRaw[];
};

export type PortalTableBaseHeaderRef = PortalTableBaseHeaderCellRef;

export type PortalTableDataRef = PortalTableBaseHeaderCellRef & {
  tableRef: HTMLTableElement | undefined;
};

export type PortalTableRef = PortalTableDataRef;
