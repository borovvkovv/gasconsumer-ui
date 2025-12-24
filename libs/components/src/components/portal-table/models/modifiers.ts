import type {
  Extends,
  ModifierAbstract,
  WidenTAllClassNames,
  WidenTModifierPadding,
  WidenTModifierTextColor,
} from '@comp/components/modifiers';

export type TRowActionsModifier<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
> = Extends<
  ModifierAbstract<AllType>,
  {
    border?: WidenTAllClassNames<BorderType> | WidenTAllClassNames<BorderType>[];
    padding?: WidenTModifierPadding<PaddingType> | WidenTModifierPadding<PaddingType>[];
    other?: WidenTAllClassNames<AllType> | WidenTAllClassNames<AllType>[];
  }
>;

export type TRowActionModifier<AllType extends string = never, TextColorType extends AllType = never> = Extends<
  ModifierAbstract<AllType>,
  {
    textColor?: WidenTModifierTextColor<TextColorType> | WidenTModifierTextColor<TextColorType>[];
    other?: WidenTAllClassNames<AllType> | WidenTAllClassNames<AllType>[];
  }
>;

export type TPortalRowPopupModifier<TextColorType extends AllType, AllType extends string> = Extends<
  ModifierAbstract<AllType>,
  {
    textColor?: WidenTModifierTextColor<TextColorType> | WidenTModifierTextColor<TextColorType>[];
    other?: WidenTAllClassNames<AllType> | WidenTAllClassNames<AllType>[];
  }
>;
