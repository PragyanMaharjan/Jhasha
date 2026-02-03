import { useParams } from 'next/navigation';

export default function AdminUserEditPage() {
  // Dummy user ID
  const params = useParams();
  const userId = params?.id || 'dummy-id';

  return (
    <div>
      <h1>Edit Admin User</h1>
      <p>Editing User ID: {userId}</p>
      <button onClick={() => alert('Edit logic here')}>Save Changes</button>
    </div>
  );
}
