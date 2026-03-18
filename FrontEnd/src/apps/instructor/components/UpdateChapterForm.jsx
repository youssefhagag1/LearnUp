import React, { use, useEffect } from 'react';
import ChapterForm from './ChapterForm';
import { reset } from '../../../rtk/slices/chapters-slice';
import { useDispatch } from 'react-redux';

function UpdateChapterForm() {
  
  return <ChapterForm mode="update" />;
}

export default UpdateChapterForm;