import React from "react";
import { useNavigate } from "react-router-dom";
import { useUsers } from "../context/UserContext";
import useInput from "../customHook/useInput";

const UserRegistration = () => {
  const navigate = useNavigate();
  const { addUser } = useUsers();

  const name = useInput("");
  const age = useInput("");
  const status = useInput("online");

  const handleSubmit = (e) => {
    e.preventDefault();

    
    if (!name.value || !age.value) {
      alert("이름과 나이를 입력하세요.");
      return;
    }

    if (isNaN(age.value)) {
      alert("나이는 숫자로 입력하세요.");
      return;
    }

    addUser({
      name: name.value,
      age: age.value,
      status: status.value,
    });

    navigate("/");
  };

  const handleCancel = () => {
    navigate("/");
  };

  return (
    <div>
      <h2>유저 등록</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            이름:{" "}
            <input
              type="text"
              {...name} 
            />
          </label>
        </div>

        <div>
          <label>
            나이:{" "}
            <input
              type="text"
              {...age}
            />
          </label>
        </div>

        <div>
          <label>
            상태:{" "}
            <select {...status}>
              <option value="online">online</option>
              <option value="offline">offline</option>
            </select>
          </label>
        </div>

        <div style={{ marginTop: 10 }}>
          <button type="submit">저장</button>
          <button type="button" onClick={handleCancel}>
            취소
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserRegistration;
