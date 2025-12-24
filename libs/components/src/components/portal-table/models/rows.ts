import type { TRowModifier } from '@comp/components/table/models/modifiers';
import type { TPortalCell, TPortalHeaderCell } from '@comp/components/portal-table/models/cells';
import type {
  TPortalRowPopupModifier,
  TRowActionModifier,
  TRowActionsModifier,
} from '@comp/components/portal-table/models/modifiers';
import type { IconName } from '@comp/components/icons/enums';

export type TPortalRow<
  Model,
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = {
  cells: TPortalCell<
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
  actionsSection?: TRowActionsSection<Model, AllType, BorderType, PaddingType, TextColorType>;
  isDisabled?: boolean;
  popup?: TPortalRowPopup<TextColorType, AllType>;
};

export type TPortalRowPopup<TextColorType extends AllType = never, AllType extends string = never> = {
  text: string;
  modifier?: TPortalRowPopupModifier<TextColorType, AllType>;
};

export type TRowActionsSection<
  Model,
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  TextColorType extends AllType = never,
> = {
  actions?: Array<TRowAction<Model, AllType, TextColorType>>;
  modifier?: TRowActionsModifier<AllType, BorderType, PaddingType>;
};

export type TRowAction<Model, AllType extends string = never, TextColorType extends AllType = never> = {
  icon: IconName;
  title: string;
  onIconClick: (value: Model) => void;
  modifier?: TRowActionModifier<AllType, TextColorType>;
};

export type TPortalHeaderRow<
  Model,
  AllType extends string = never,
  TextType extends AllType = never,
  TextColorType extends AllType = never,
  TextAlignType extends AllType = never,
  PositionType extends AllType = never,
  PaddingType extends AllType = never,
  BorderType extends AllType = never,
  WidthType extends AllType = never,
> = {
  cells: Array<
    TPortalHeaderCell<
      Model,
      AllType,
      BorderType,
      PaddingType,
      PositionType,
      TextAlignType,
      TextColorType,
      TextType,
      WidthType
    >
  >;
  modifier?: TRowModifier<AllType, TextType, TextColorType>;
};
