import type { PortableTextBlock } from '@portabletext/types'

// Placeholder article copy for posts that do not yet have a published body.
export const articlePlaceholder: PortableTextBlock[] = [
  {
    _type: 'block',
    _key: 'intro',
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: 'text',
        marks: [],
        text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer vitae justo eget magna fermentum iaculis. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
      },
    ],
  },
  {
    _type: 'block',
    _key: 'planning',
    style: 'h2',
    markDefs: [],
    children: [{ _type: 'span', _key: 'text', marks: [], text: 'Lorem ipsum dolor sit amet' }],
  },
  {
    _type: 'block',
    _key: 'planning-copy',
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: 'text',
        marks: [],
        text: 'Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Donec ullamcorper nulla non metus auctor fringilla. Maecenas faucibus mollis interdum. Aenean lacinia bibendum nulla sed consectetur, vestibulum id ligula porta felis euismod semper.',
      },
    ],
  },
  {
    _type: 'block',
    _key: 'planning-detail',
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: 'text',
        marks: [],
        text: 'Nullam quis risus eget urna mollis ornare vel eu leo. Cras mattis consectetur purus sit amet fermentum. Curabitur blandit tempus porttitor. Donec sed odio dui, et malesuada fames ac turpis egestas.',
      },
    ],
  },
  {
    _type: 'block',
    _key: 'visibility',
    style: 'h2',
    markDefs: [],
    children: [{ _type: 'span', _key: 'text', marks: [], text: 'Consectetur adipiscing elit' }],
  },
  {
    _type: 'block',
    _key: 'visibility-copy',
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: 'text',
        marks: [],
        text: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.',
      },
    ],
  },
  {
    _type: 'block',
    _key: 'quote',
    style: 'blockquote',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: 'text',
        marks: [],
        text: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      },
    ],
  },
  {
    _type: 'block',
    _key: 'next',
    style: 'h2',
    markDefs: [],
    children: [
      { _type: 'span', _key: 'text', marks: [], text: 'Sed do eiusmod tempor incididunt' },
    ],
  },
  {
    _type: 'block',
    _key: 'next-copy',
    style: 'normal',
    markDefs: [],
    children: [
      {
        _type: 'span',
        _key: 'text',
        marks: [],
        text: 'Etiam porta sem malesuada magna mollis euismod. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Vestibulum id ligula porta felis euismod semper. Nulla vitae elit libero, a pharetra augue. Aenean eu leo quam, pellentesque ornare sem lacinia quam venenatis vestibulum.',
      },
    ],
  },
]
