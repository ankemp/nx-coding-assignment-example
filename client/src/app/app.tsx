import { useEffect, useState } from 'react';
import { Routes, Route, useNavigate, useParams } from 'react-router-dom';
import { Ticket, User } from '@acme/shared-models';

import styles from './app.module.css';
import Tickets from './tickets/tickets';
import { TicketForm, TicketFormValues } from '@acme/form';

interface TicketDetailsWrapperProps {
  tickets: Ticket[];
  users: User[];
  onSubmit: (values: TicketFormValues) => void;
  onUpdate: (values: TicketFormValues) => void;
}

const TicketDetailsWrapper = ({
  tickets,
  users,
  onSubmit,
  onUpdate,
}: TicketDetailsWrapperProps) => {
  const { id } = useParams();
  const ticket = tickets.find((t: Ticket) => t.id === Number(id));
  const [isLoading, setIsLoading] = useState(false);

  if (!ticket) {
    return <h2>Ticket not found</h2>;
  }

  const handleToggleComplete = async () => {
    if (!ticket) return;
    setIsLoading(true);
    try {
      const newCompletedState = !ticket.completed;
      const url = `/api/tickets/${ticket.id}/complete`;
      const method = newCompletedState ? 'PUT' : 'DELETE';

      const response = await fetch(url, { method });
      if (response.ok) {
        onUpdate({ ...ticket, completed: newCompletedState });
      } else {
        console.error('Failed to update ticket completion status');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleAssigneeChange = async (userId: number | null) => {
    if (!ticket) return;
    setIsLoading(true);
    try {
      const url =
        userId === null
          ? `/api/tickets/${ticket.id}/unassign`
          : `/api/tickets/${ticket.id}/assign/${userId}`;

      const response = await fetch(url, { method: 'PUT' });

      if (response.ok) {
        onUpdate({ ...ticket, assigneeId: userId });
      } else {
        console.error('Failed to assign/unassign ticket');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <TicketForm
      initialValues={ticket}
      users={users}
      onSubmit={(values) => onSubmit({ ...values, id: ticket.id })}
      onToggleComplete={handleToggleComplete}
      onAssigneeChange={handleAssigneeChange}
      isLoading={isLoading}
    />
  );
};

const App = () => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([] as Ticket[]);
  const [users, setUsers] = useState([] as User[]);

  // Very basic way to synchronize state with server.
  // Feel free to use any state/fetch library you want (e.g. react-query, xstate, redux, etc.).
  useEffect(() => {
    async function fetchTickets() {
      const data = await fetch('/api/tickets').then();
      setTickets(await data.json());
    }

    async function fetchUsers() {
      const data = await fetch('/api/users').then();
      setUsers(await data.json());
    }

    fetchTickets();
    fetchUsers();
  }, []);

  const onTicketUpdate = (updatedTicketData: TicketFormValues) => {
    setTickets((currentTickets) =>
      currentTickets.map((t) => {
        if (t.id === updatedTicketData.id) {
          return { ...t, ...updatedTicketData };
        }
        return t;
      })
    );
  };

  const onSubmit = async (ticketData: TicketFormValues) => {
    const response = await fetch('/api/tickets', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: ticketData.description }),
    });

    if (response.ok) {
      const newTicket = await response.json();
      setTickets([...tickets, newTicket]);
      navigate('/');
    }
  };

  return (
    <div className={styles['app']}>
      <h1 className="font-bold text-3xl">Ticketing App</h1>
      <Routes>
        <Route path="/" element={<Tickets tickets={tickets} users={users} />} />
        <Route
          path="/new"
          element={
            <TicketForm
              initialValues={{
                description: '',
                assigneeId: null,
                completed: false,
              }}
              users={users}
              onSubmit={onSubmit}
            />
          }
        />
        <Route
          path="/:id"
          element={
            <TicketDetailsWrapper
              tickets={tickets}
              users={users}
              onSubmit={onSubmit}
              onUpdate={onTicketUpdate}
            />
          }
        />
      </Routes>
    </div>
  );
};

export default App;
