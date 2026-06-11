import { useEffect, useState } from "react";
import axios from "axios";

export default function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const result = await axios.get("http://localhost:3069/users");
      setUsers(result.data);
    };

    fetchUsers();
  }, []);

  console.log(users);

  return (
    <>
      {
        <table bgcolor="white" border="2px">
          <tr bgcolor="green">
            <th>UserId</th>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile Number</th>
          </tr>
            {users.map((user) => (
              <tr key={user.user_id}>
                <td >{user.user_id}</td>
                <td >{user.user_name}</td>
                <td >{user.email}</td>
                <td >{user.mobile_number}</td>
              </tr>
            ))}
        </table>
      }
    </>
  );
}
