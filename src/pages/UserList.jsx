import React from "react";
import { useNavigate } from "react-router-dom";
import { useUsers } from "../context/UserContext";


const UserList = () => {
  const navigate = useNavigate();
  const { users } = useUsers();

  const goDetail = (id) => {
    navigate(`/user/${id}`);
  };

  const goRegister = () => {
    navigate("/user");
  };

  return (
    <div>
      <h2>유저 목록</h2>
      <button onClick={goRegister}>유저 등록</button>

      <ul>
        {users.map((user) => (
          <li
            key={user.id}
            style={{ cursor: "pointer" }}
            onClick={() => goDetail(user.id)}
          >
            {user.name} (나이: {user.age}, 상태: {user.status})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
