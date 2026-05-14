import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Table } from './Table';

describe('Table', () => {
  it('renders rows and columns', () => {
    render(
      <Table aria-label="Test">
        <Table.Header>
          <Table.Column isRowHeader>Name</Table.Column>
        </Table.Header>
        <Table.Body>
          <Table.Row id="1">
            <Table.Cell>Ada</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table>,
    );
    expect(screen.getByRole('grid', { name: 'Test' })).toBeInTheDocument();
  });
});
