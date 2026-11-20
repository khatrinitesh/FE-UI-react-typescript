import { useState } from "react";

export default function Filter() {
  const [search, setSearch] = useState<string>("");

  const users = ["John", "Alex", "Sam", "David"];

  const filteredUsers = users.filter((user) => user.toLocaleLowerCase().includes(search.toLocaleLowerCase()));
  return (
    <div>
      <input type="text" onChange={(e) => setSearch(e.target.value)} />
      {filteredUsers.map((user) => (
        <p key={user}>{user}</p>
      ))}
    </div>
  );
}
