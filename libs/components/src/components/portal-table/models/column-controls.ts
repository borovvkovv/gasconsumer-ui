import type { MaybeRef } from 'vue';
import type { SortOrderEnum } from '@comp/enums/sort-order';
import type { UseQueryReturnType } from '@tanstack/vue-query';
import type { IconName } from '@comp/components/icons/utils/models';
import type { IBaseDateInputProps } from '@comp/components/inputs/utils/models';
import type { ISelectItem } from '@comp/components/selects/utils/models';
import type { QueryParam } from '@comp/components/portal-table/models/table';

export type TColumnControlFilterSingleCommon = {
  column: string;
  placeholder: string;
};

export type TColumnControlFilterRangeCommon = {
  minValueName: string;
  maxValueName: string;
};

export type ISelectedOption = {
  getColumnData: () => UseQueryReturnType<ISelectItem[], Error | null> | ISelectItem[];
};

export type TColumnControlFilterSwitchSelect = TColumnControlFilterSingleCommon &
  ISelectedOption & {
    type: 'filterSelectSwitch';
  };

export type TColumnControlFilterNumberRange = TColumnControlFilterRangeCommon & {
  type: 'filterNumberRange';
  measureIconName?: IconName;
};

export type TColumnControlFilterDateRange = TColumnControlFilterRangeCommon &
  IBaseDateInputProps & {
    type: 'filterDateRange';
    defaultMinValueDate?: Date;
    defaultMaxValueDate?: Date;
  };

export type TColumnControlFilterSelect = TColumnControlFilterSingleCommon &
  ISelectedOption & {
    type: 'filterSelect';
  };

export type TColumnControlFilterSwitchMultiSelect = TColumnControlFilterSingleCommon &
  ISelectedOption & {
    type: 'filterMultiSelectSwitch';
    selectedZeroText?: string;
    selectedAllText?: string;
    filterNotAppliedText?: string;
  };

export type TColumnControlFilterText = TColumnControlFilterSingleCommon & {
  type: 'filterText';
};

export type TColumnControlSort = {
  type: 'sort';
  sortOrder?: SortOrderEnum;
  sortCode: number;
  onChangeSortOrderHandler: () => void;
  column: string;
};

export type PortalTableFilter =
  | TColumnControlFilterSwitchSelect
  | TColumnControlFilterNumberRange
  | TColumnControlFilterSelect
  | TColumnControlFilterSwitchMultiSelect
  | TColumnControlFilterDateRange
  | TColumnControlFilterText;

export type TColumnControl = PortalTableFilter | TColumnControlSort;

export interface IPortalTableFilterProps<K extends PortalTableFilter> extends IColumnControlPosition {
  columnControl: K;
}

export interface PortalTableFilterInfo<K extends PortalTableFilter> extends IPortalTableFilterProps<K> {
  headerTitle: string;
}

export type IPortalTableFilterRef = IColumnControlPosition & {
  type: string;
  reset: () => void;
  validator: MaybeRef<{
    $validate(): Promise<boolean>;
    $touch(): void;
    $reset(): void;
  }>;
  isError: MaybeRef<boolean>;
  getQueryParam: () => QueryParam | QueryParam[];
  clear: () => void;
};

export interface IColumnControlPosition {
  columnControlIndex?: number;
  headerCellIndex?: number;
}
