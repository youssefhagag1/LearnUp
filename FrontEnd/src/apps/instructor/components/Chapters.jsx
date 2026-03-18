import { useSelector } from 'react-redux';
import { Outlet, useParams } from 'react-router-dom'
import styles from "../styles/Chapters.module.css"
function Chapters() {
 const {id} = useParams();
     const {chapters , loading , error} = useSelector(state => state.courses);
 
     if(!chapters) return null;

  return (
    <div className={styles.chapters}>
        <div>
          <Outlet/>
        </div>
    </div>
  )
}

export default Chapters
