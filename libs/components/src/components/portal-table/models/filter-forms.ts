import type { ISelectItem } from '@comp/components/selects/utils/models';
import type { QueryParam } from '@comp/components/portal-table/models/table';

export type ColumnFilterSwitchSelectForm = {
  radio: ColumnFilterSelectSwitchState;
  selectedOption: ISelectItem | undefined;
};

export type ColumnFilterSwitchMultiSelectForm = {
  radio: ColumnFilterMultiSelectSwitchState;
  selectedOptions: ISelectItem[] | undefined;
};

export type ColumnFilterNumberRangeForm = {
  minValue: number | undefined;
  maxValue: number | undefined;
};

export type ColumnFilterDateRangeForm = {
  minValue: Date | undefined;
  maxValue: Date | undefined;
};

export type ColumnFilterSelectForm = {
  selectedOption: ISelectItem | undefined;
};

export type ColumnFilterTextForm = {
  text: string | undefined;
};

export type TColumnControlExpose = {
  isActive: boolean;
  type: string;
};

export type TColumnControlSortExpose = TColumnControlExpose;

export type TColumnControlFilterExpose = TColumnControlExpose & {
  isDropDownShown: boolean;
  queryParam: QueryParam[] | QueryParam | undefined;
};

export enum ColumnFilterSelectSwitchState {
  All = 'All',
  FromSelect = 'FromSelect',
}

export enum ColumnFilterMultiSelectSwitchState {
  NotApply = 'NotApply',
  SelectZero = 'SelectZero',
  FromSelect = 'FromSelect',
}
