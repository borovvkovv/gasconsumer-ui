import type {
  Extends,
  ModifierAbstract,
  WidenTAllClassNames,
  WidenTBorderClassNames,
  WidenTModifierPadding,
  WidenTModifierPosition,
  WidenTModifierText,
  WidenTModifierTextAlign,
  WidenTModifierTextColor,
  WidenTModifierWidth,
} from '@comp/components/modifiers';

export type TCellModifier<
  AllType extends string = never,
  BorderType extends AllType = never,
  PaddingType extends AllType = never,
  PositionType extends AllType = never,
  TextAlignType extends AllType = never,
  TextColorType extends AllType = never,
  TextType extends AllType = never,
  WidthType extends AllType = never,
> = Extends<
  ModifierAbstract<AllType>,
  {
    text?: WidenTModifierText<TextType>;
    textColor?: WidenTModifierTextColor<TextColorType>;
    textAlign?: WidenTModifierTextAlign<TextAlignType>;
    verticalAlign?: WidenTModifierPosition<PositionType>;
    padding?: WidenTModifierPadding<PaddingType> | WidenTModifierPadding<PaddingType>[];
    border?: WidenTBorderClassNames<BorderType>[];
    width?: WidenTModifierWidth<WidthType> | WidenTModifierWidth<WidthType>[];
    other?: WidenTAllClassNames<AllType> | WidenTAllClassNames<AllType>[];
  }
>;

export type TRowModifier<AllType extends string, TextType extends AllType, TextColorType extends AllType> = Extends<
  ModifierAbstract<AllType>,
  {
    text?: WidenTModifierText<TextType>;
    textColor?: WidenTModifierTextColor<TextColorType>;
    other?: WidenTAllClassNames<AllType> | WidenTAllClassNames<AllType>[];
  }
>;

export type TTableModifier<
  AllType extends string = never,
  TextType extends AllType = never,
  TextColorType extends AllType = never,
  WidthType extends AllType = never,
> = Extends<
  ModifierAbstract<AllType>,
  {
    text?: WidenTModifierText<TextType>;
    textColor?: WidenTModifierTextColor<TextColorType>;
    width?: WidenTModifierWidth<WidthType> | WidenTModifierWidth<WidthType>[];
    other?: WidenTAllClassNames<AllType> | WidenTAllClassNames<AllType>[];
  }
>;
