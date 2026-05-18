import { SectionType } from '../data/types';
import { BlockProps } from './HeaderBlock';
import { HeaderBlock } from './HeaderBlock';
import { RichTextBlock } from './RichTextBlock';
import { TimelineBlock } from './TimelineBlock';
import { TagsBlock } from './TagsBlock';
import { RatedListBlock } from './RatedListBlock';
import { BulletListBlock } from './BulletListBlock';
import { KeyValueBlock } from './KeyValueBlock';
import React from 'react';

export type Block = React.FC<BlockProps>;

export const blockRegistry: Record<SectionType, Block> = {
  'header': HeaderBlock,
  'richtext': RichTextBlock,
  'timeline': TimelineBlock,
  'tags': TagsBlock,
  'rated-list': RatedListBlock,
  'bullet-list': BulletListBlock,
  'key-value': KeyValueBlock,
};
