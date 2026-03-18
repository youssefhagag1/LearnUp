import { FaUserGroup } from "react-icons/fa6";
import { MdOutlineSlowMotionVideo } from "react-icons/md";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { FaUpload } from "react-icons/fa";
import Aside from '../../../shared/components/Aside';

function AsideIns() {
  return (
    <Aside links={[ { name: "Courses", path: "courses", icon: <MdOutlineSlowMotionVideo /> }, { name: "Students", path: "students", icon: <FaUserGroup /> }, { name: "Blogs", path: "blogs", icon: <FaUpload /> }, { name: "Earnings", path: "earnings", icon: <RiMoneyDollarCircleLine /> }]} />
  )
}

export default AsideIns
