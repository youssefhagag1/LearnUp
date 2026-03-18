import React from "react";
import CountUp from "react-countup";
import styles from "../../assets/styles/Tip.module.css";

function Tip({ title, count, color, bg, icon: Icon }) {
  return (
    <div className={styles.card} style={{ backgroundColor: bg }}>
      <h4 style={{ color }} className={styles.title}>
        {title}
      </h4>
      <div className="d-flex align-items-center justify-content-between">
        <span className={styles.count}>
           <CountUp end={count} duration={0.5} /> 
        </span>
        <span>{Icon && <Icon size={28} />}</span>
      </div>
    </div>
  );
}

export default Tip;
