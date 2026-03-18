import React, { useEffect, useState } from 'react'
import styles from '../styles/SubscriptionsForm.module.css'
import { useDispatch, useSelector } from 'react-redux'
import { publishNewsViaEmail, resetPublishNews } from '../../../rtk/slices/subscribe-slice'
import Swal from 'sweetalert2'

function SubscriptionsForm() {
  const dispatch = useDispatch();
  const { publishLoading, publishError, publishResult } = useSelector((state) => state.subscribe);

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    await dispatch(publishNewsViaEmail({ subject, message }));
  };

  useEffect(() => {
    if (publishResult?.status === "success") {
      setSubject("");
      setMessage("");
      Swal.fire({
        title: "Success",
        text: publishResult?.message || "Newsletter published successfully",
        icon: "success"
      });
      dispatch(resetPublishNews());
    }
  }, [publishResult, dispatch]);

  useEffect(() => {
    if (publishError) {
      Swal.fire({
        title: "Error",
        text: publishError?.message || "Failed to publish newsletter",
        icon: "error"
      });
      dispatch(resetPublishNews());
    }
  }, [publishError, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetPublishNews());
    };
  }, [dispatch]);

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h3>Publish Newsletter</h3>

        <label htmlFor='subject'>Subject</label>
        <input
          id='subject'
          type='text'
          placeholder='Enter newsletter subject'
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <label htmlFor='message'>Message</label>
        <textarea
          id='message'
          rows={8}
          placeholder='Write your newsletter content...'
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button type='submit' disabled={publishLoading}>
          {publishLoading ? "Publishing..." : "Publish News"}
        </button>
      </form>
    </div>
  )
}

export default SubscriptionsForm
