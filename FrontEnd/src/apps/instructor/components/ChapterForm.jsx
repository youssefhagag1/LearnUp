import React, { useState, useEffect } from 'react';
import styles from "../styles/ChapterForm.module.css";
import MainTitle from './../../../shared/components/MainTitle';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createChapter, updateChapter, reset } from '../../../rtk/slices/chapters-slice';
import Spinner from 'react-bootstrap/Spinner';
import { getChapters } from './../../../rtk/slices/courses-slice';

function ChapterForm({ mode = "add" }) {
  const navigate = useNavigate();
  const { chapter, loading } = useSelector(state => state.chapters);
  const { id, chapterId } = useParams();
  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [titleError, setTitleError] = useState(null);

  useEffect(() => {
    if (mode === "add") {
      dispatch(reset());
      setTitle("");
    }
  }, [mode, dispatch]);

  useEffect(() => {
    if (mode === "update" && chapter) {
      setTitle(chapter.title || "");
    }
   if(chapter) dispatch(getChapters({id}));
  }, [chapter, mode]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setTitleError("Title is required");
      return;
    }

    if (mode === "add") {
      dispatch(createChapter({ id, title }))
        .unwrap()
        .then((res) => {
          navigate(res._id);
        });
    } else {
      dispatch(updateChapter({ data: { title }, id: chapterId }))
    }
  };

  return (
    <div className={`${styles.chapterForm} ${mode === "add" ? "vh-100" : styles.fullWidth}`}>
      <div>
        <MainTitle
          title={mode === "add" ? "Create New Chapter" : "Update Chapter"}
          left={true}
        />

        <form onSubmit={handleSubmit}>
          <label>Title</label>

          <input
            type="text"
            name="title"
            placeholder="Title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setTitleError(null);
            }}
          />

          {titleError && <p className={styles.error}>{titleError}</p>}

          <button disabled={loading}>
            {loading ? (
              <Spinner animation="border" size="sm" />
            ) : mode === "add" ? (
              "Create"
            ) : (
              "Update"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChapterForm;