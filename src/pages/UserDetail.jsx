import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useUsers } from "../context/UserContext";


const UserDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getUserById, deleteUser } = useUsers();

  const user = getUserById(id);

  const goBack = () => {
    navigate("/");
  };

  const handleDelete = () => {
    if (!user) return;
    deleteUser(user.id);
    navigate("/");
  };

  if (!user) {
    return (
      <div>
        <h2>유저 상세 정보</h2>
        <p>유저를 찾을 수 없습니다.</p>
        <button onClick={goBack}>목록으로</button>
      </div>
    );
  }

  return (
    <div>
      <h2>유저 상세 정보</h2>
      <p>이름: {user.name}</p>
      <p>나이: {user.age}</p>
      <p>상태: {user.status}</p>

      <button onClick={goBack}>목록으로</button>
      <button onClick={handleDelete}>삭제</button>
    </div>
  );
};

export default UserDetail;
