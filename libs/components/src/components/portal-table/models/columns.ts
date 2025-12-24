export type BaseColumnSetting = {
  isHidden?: boolean;
  isDisabled?: boolean;
  index?: number;
};

export type ColumnSetting = Required<BaseColumnSetting> & {
  title: string;
  isHidden: boolean;
  isHiddenInitially: boolean;
  isDisabled: boolean;
  index: number;
  initialIndex: number;
  columnIndexes: number | number[];
};
