import { User } from '@acme/shared-models';
import { Link } from 'react-router-dom';
import { Form, Formik, FormikHelpers } from 'formik';

export interface TicketFormValues {
  id?: number;
  description: string;
  assigneeId: number | null;
  completed: boolean;
}

export interface TicketFormProps {
  initialValues: TicketFormValues;
  users: User[];
  onSubmit: (
    values: TicketFormValues,
    formikHelpers: FormikHelpers<TicketFormValues>
  ) => void | Promise<any>;
  onToggleComplete?: () => void;
  onAssigneeChange?: (userId: number | null) => void;
  isLoading?: boolean;
}

export function TicketForm(props: TicketFormProps) {
  const {
    initialValues,
    users,
    onSubmit,
    onToggleComplete,
    onAssigneeChange,
    isLoading,
  } = props;

  return (
    <Formik
      initialValues={initialValues}
      onSubmit={onSubmit}
      enableReinitialize
    >
      {({ values, handleChange, setFieldValue, isSubmitting }) => {
        const disabled = isLoading || isSubmitting;

        return (
          <Form className="flex flex-col gap-4">
            <div className="flex flex-col">
              <label htmlFor="description" className="font-bold mb-2">
                Description
              </label>
              {initialValues.id ? (
                <p className="p-2 font-mono bg-gray-100 rounded">
                  {values.description}
                </p>
              ) : (
                <textarea
                  id="description"
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                  className="p-2 border rounded"
                  disabled={disabled}
                />
              )}
            </div>
            {initialValues.id && (
              <div className="flex flex-col">
                <label htmlFor="assigneeId" className="font-bold mb-2">
                  Assignee
                </label>
                <div className="flex items-center gap-2">
                  <select
                    id="assigneeId"
                    name="assigneeId"
                    value={values.assigneeId ?? ''}
                    onChange={(e) =>
                      onAssigneeChange &&
                      onAssigneeChange(
                        e.target.value ? Number(e.target.value) : null
                      )
                    }
                    className="p-2 border rounded flex-grow"
                    disabled={disabled}
                  >
                    <option value="" disabled>
                      Select assignee
                    </option>
                    {users.map((user) => (
                      <option key={user.id} value={user.id}>
                        {user.name}
                      </option>
                    ))}
                  </select>
                  {values.assigneeId && (
                    <button
                      type="button"
                      onClick={() => onAssigneeChange && onAssigneeChange(null)}
                      className="bg-gray-300 text-black font-bold py-2 px-4 rounded"
                      disabled={disabled}
                    >
                      Unassign
                    </button>
                  )}
                </div>
              </div>
            )}
            {initialValues.id && (
              <button
                type="button"
                onClick={onToggleComplete}
                className={`font-bold py-2 px-4 rounded w-full ${
                  values.completed
                    ? 'bg-green-500 text-white'
                    : 'bg-gray-300 text-black'
                }`}
                disabled={disabled}
              >
                {values.completed ? 'Completed' : 'Incomplete'}
              </button>
            )}
            {!initialValues.id && (
              <button
                type="submit"
                className="bg-blue-500 text-white font-bold py-2 px-4 rounded"
                disabled={disabled}
              >
                {isSubmitting ? 'Creating...' : 'Create Ticket'}
              </button>
            )}
            <Link className="hover:underline" to="/">
              Back
            </Link>
          </Form>
        );
      }}
    </Formik>
  );
}

export default TicketForm;
