import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import Tickets from './tickets';

describe('Tickets', () => {
  it('should render successfully', () => {
    const { baseElement } = render(
      <MemoryRouter>
        <Tickets tickets={[]} users={[]} />
      </MemoryRouter>
    );
    expect(baseElement).toBeTruthy();
  });
});
