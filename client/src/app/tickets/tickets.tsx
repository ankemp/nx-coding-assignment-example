import { Ticket, User } from '@acme/shared-models';
import { Link } from 'react-router-dom';
import styles from './tickets.module.css';

export interface TicketsProps {
  tickets: Ticket[];
  users: User[];
}

export function Tickets(props: TicketsProps) {
  return (
    <div className={styles['tickets']}>
      <h2>Tickets</h2>
      {props.tickets ? (
        <ul>
          {props.tickets.map((t) => (
            <li key={t.id}>
              <Link to={`/${t.id}`} className="hover:underline">
                Ticket: {t.id}, {t.description}
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <span>...</span>
      )}
      <div className="flex justify-end mt-4">
        <Link
          to="/new"
          className="bg-blue-500 text-white font-bold py-2 px-4 rounded"
        >
          New Ticket
        </Link>
      </div>
    </div>
  );
}

export default Tickets;
