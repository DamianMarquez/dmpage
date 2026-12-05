import { Link } from 'react-router-dom';

type Props = {
  to: string;
  label: string;
};

export default function ButtonLink({ to, label }: Props) {
  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <Link to={to} className="btn btn-ghost">
        {label}
      </Link>
    </div>
  );
}
