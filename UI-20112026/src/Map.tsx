interface User {
  id: number;
  name: string;
  role: string;
}

export default function Map() {
  const users: User[] = [
    { id: 1, name: "John", role: "Developer" },
    { id: 2, name: "Alex", role: "Designer" },
    { id: 3, name: "Sam", role: "Manager" },
  ];
  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {users.map((user) => (
          <div key={user.id} className="rounded-lg border p-4">
            <h2>{user.name}</h2>
            <p>{user.role}</p>
          </div>
        ))}
      </div>
    </>
  );
}
