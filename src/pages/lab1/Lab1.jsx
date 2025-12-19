import Profile from "./Profile";
import "./Lab1.css";

function Lab1() {
  const users = [
    {
      name: "Alice Johnson",
      role: "Frontend Developer",
      avatarUrl: "https://i.pravatar.cc/150?img=22",
    },
    {
      name: "Bob Smith",
      role: "Backend Developer",
      avatarUrl: "https://i.pravatar.cc/150?img=43",
    },
    {
      name: "Charlie Brown",
      role: "UI/UX Designer",
      avatarUrl: "https://i.pravatar.cc/150?img=32",
    },
    {
      name: "Diana Prince",
      role: "Project Manager",
      avatarUrl: "https://i.pravatar.cc/150?img=42",
    },
    {
      name: "Ethan Hunt",
      role: "QA Engineer",
      avatarUrl: "https://i.pravatar.cc/150?img=5",
    },
    {
      name: "Fiona Lee",
      role: "DevOps Engineer",
      avatarUrl: "https://i.pravatar.cc/150?img=14",
    },
  ];

  return (
    <div className="lab1-container">
      {users.map((user, index) => (
        <Profile
          key={index}
          name={user.name}
          role={user.role}
          avatarUrl={user.avatarUrl}
        />
      ))}
    </div>
  );
}

export default Lab1;
