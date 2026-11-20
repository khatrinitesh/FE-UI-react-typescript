interface User {
  id: number;
  name: string;
}

const users: User[] = [
  { id: 1, name: "John Shah" },
  { id: 2, name: "Alex Jain" },
  { id: 3, name: "Sachin Kadam" },
  { id: 4, name: "vishal Kapadia" },
  { id: 5, name: "vishal Khatri" },
];

export default function FindUserId() {
  const selectedUser = users.filter((val) => val.name.toLocaleLowerCase().includes("vishal"));
  return (
    <div>
      {selectedUser.map((val, index) => (
        <div key={index}>{val.name}</div>
      ))}
    </div>
  );
}
