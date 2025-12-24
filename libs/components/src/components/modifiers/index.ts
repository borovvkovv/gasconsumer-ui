import type {
  TAllClassNames,
  TPaddingClassNames,
  TTextClassNames,
  TBorderClassNames,
  TPositionClassNames,
} from '@comp/types/cssClasses';

export type Extends<T, U extends T> = U;
type ModifierType = 'text' | 'textColor' | 'textAlign' | 'verticalAlign' | 'padding' | 'width' | 'other' | 'border';

export type ModifierAbstract<T extends string> = {
  [key in ModifierType]?: WidenTAllClassNames<T> | WidenTAllClassNames<T>[];
};

export type TModifierText = Extends<
  TAllClassNames,
  | 'text-size-2'
  | 'text-size-3'
  | 'text-size-4'
  | 'text-size-5'
  | 'text-size-6'
  | 'text-size-7'
  | 'text-size-h4'
  | 'text-size-h5'
>;

export type TModifierTextAlign = Extends<TAllClassNames, 'text-left' | 'text-right' | 'text-center'>;
export type TModifierTextColor = Extends<TAllClassNames, TTextClassNames>;
export type TModifierPadding = Extends<TAllClassNames, TPaddingClassNames>;
export type TModifierBorder = Extends<TAllClassNames, TBorderClassNames>;
export type TModifierWidth = TAllClassNames;
export type TModifierPosition = Extends<TAllClassNames, TPositionClassNames>;

export type WidenTAllClassNames<T extends string> = TAllClassNames | T;
export type WidenTModifierText<T extends string> = TModifierText | T;
export type WidenTModifierTextAlign<T extends string> = TModifierTextAlign | T;
export type WidenTModifierTextColor<T extends string> = TModifierTextColor | T;
export type WidenTModifierPadding<T extends string> = TModifierPadding | T;
export type WidenTBorderClassNames<T extends string> = TModifierBorder | T;
export type WidenTModifierWidth<T extends string> = TModifierWidth | T;
export type WidenTModifierPosition<T extends string> = TModifierPosition | T;
