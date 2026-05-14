import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table } from './Table';

const meta = {
  title: 'Organisms/Table',
  component: Table,
  tags: ['autodocs'],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { 'aria-label': 'People' },
  render: (args) => (
    <Table {...args}>
      <Table.Header>
        <Table.Column isRowHeader>Name</Table.Column>
        <Table.Column>Role</Table.Column>
        <Table.Column>Email</Table.Column>
      </Table.Header>
      <Table.Body>
        <Table.Row id="1">
          <Table.Cell>Ada Lovelace</Table.Cell>
          <Table.Cell>Engineer</Table.Cell>
          <Table.Cell>ada@example.com</Table.Cell>
        </Table.Row>
        <Table.Row id="2">
          <Table.Cell>Alan Turing</Table.Cell>
          <Table.Cell>Researcher</Table.Cell>
          <Table.Cell>alan@example.com</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  ),
};
