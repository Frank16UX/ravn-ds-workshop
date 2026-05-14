import type { Meta, StoryObj } from '@storybook/react-vite';
import { Label } from '../../atoms/Label';
import { TagGroup } from './TagGroup';

const meta = {
  title: 'Molecules/TagGroup',
  component: TagGroup,
  tags: ['autodocs'],
} satisfies Meta<typeof TagGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <TagGroup selectionMode="multiple">
      <Label>Filters</Label>
      <TagGroup.List>
        <TagGroup.Tag id="new">New</TagGroup.Tag>
        <TagGroup.Tag id="popular">Popular</TagGroup.Tag>
        <TagGroup.Tag id="trending">Trending</TagGroup.Tag>
      </TagGroup.List>
    </TagGroup>
  ),
};
