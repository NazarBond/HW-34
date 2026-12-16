import { useDispatch, useSelector } from 'react-redux';
import { deleteContact } from '../../redux/operations';
import { selectVisibleContacts } from '../../redux/selectors';

export const ContactList = () => {
  const dispatch = useDispatch();
  const visibleContacts = useSelector(selectVisibleContacts);

  return (
    <ul className="list">
      {visibleContacts.map(({ id, name, phone }) => (
        <li key={id} className="list-item">
          <span>
            <strong>{name}:</strong> {phone}
          </span>
          <button
            type="button"
            onClick={() => dispatch(deleteContact(id))}
            className="delete-btn"
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
};
