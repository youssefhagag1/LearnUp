import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import styles from "../../assets/styles/Verify2fa.module.css";
import { login2FA, verify2FA } from '../../rtk/slices/2fa-slice'; 
import { Spinner } from 'react-bootstrap';
import Cookies from "js-cookie"
function Verify2fa() {
  const user_token = Cookies.get("token")
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(state => state.profile);
  const auth = useSelector(state => state.auth);
  const { loading } = useSelector(state => state.twoFactor);
  const [userId, setUserId] = useState(null);
  const [token, setToken] = useState(["", "", "", "", "", ""]);

  useEffect(() => {
    setUserId(user?.id || auth.data?.userId);
  }, [user, auth]);

  const handleChange = (e, index) => {
    const val = e.target.value;
    if (/^[0-9]?$/.test(val)) {
      const newToken = [...token];
      newToken[index] = val;
      setToken(newToken);

      // focus to next input if filled
      if (val && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput.focus();
      }
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  const code = token.join("");
  if (code.length < 6) return;
  let result
  if (user_token) {
   result = await dispatch(verify2FA({ token: code })).unwrap()
  } else {
   result = await dispatch(login2FA({ token: code, userId })).unwrap()
  }
  if(result === "success"){
    navigate("/profile");
  }

} 


  return (
    <div className={styles.container}>
      <h2>Verify 2FA</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.otpInputs}>
          {token.map((val, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength="1"
              value={val}
              onChange={(e) => handleChange(e, index)}
              className={styles.otpInput}
            />
          ))}
        </div>
        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? <Spinner animation="border" size="sm" /> : "Verify"}
        </button>
      </form>
    </div>
  );
}

export default Verify2fa;

