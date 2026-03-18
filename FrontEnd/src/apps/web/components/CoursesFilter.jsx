import React from 'react'
import styles from "../styles/CoursesFilter.module.css"
import FilterLabel from './FilterLabel';
import Rate from '../../../shared/components/Rate';

const levels = [
    { value: '', label: 'All' },
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'pro', label: 'Pro' },
  ];
const prices = [
    { value: '', label: 'All' },
    { value: 'free', label: 'Free' },
    { value: 'paid', label: 'Paid' },
  ];
function CoursesFilter({filter , setFilter}) {
  return (
    <div className={styles.coursesFilter}>

      {/* Search */}
      <div className={styles.section}>
        <FilterLabel text="Search"/>
        <input
          type="text"
          value={filter.search}
          onChange={(e) => setFilter({...filter, search: e.target.value})}
          placeholder="Search courses..."
          className={`form-control ${styles.searchInput}`}
        />
      </div>

      {/* Level */}
      <div className={styles.section}>
        <FilterLabel text="Level"/>
        <div className={`d-flex flex-column gap-2 ${styles.optionGroup}`}>
          {levels.map((level) => (
            <label key={level.value} className={`${styles.option} ${filter.level === level.value ? styles.optionActive : ""}`}>
              <input
                type="radio"
                name="level"
                value={level.value}
                checked={filter.level === level.value}
                onChange={(e) => setFilter({...filter, level: e.target.value})}
                className="form-check-input"
              />
              <span>{level.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className={styles.section}>
        <FilterLabel text="Price"/>
        <div className={`d-flex flex-column gap-2 ${styles.optionGroup}`}>
          {prices.map((price) => (
            <label key={price.value} className={`${styles.option} ${filter.price === price.value ? styles.optionActive : ""}`}>
              <input
                type="radio"
                name="price"
                value={price.value}
                checked={filter.price === price.value}
                onChange={(e) => setFilter({...filter, price: e.target.value})}
                className="form-check-input"
              />
              <span>{price.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className={styles.section}>
        <FilterLabel text="Rating"/>
        <div className={`d-flex flex-column gap-2 ${styles.optionGroup}`}>
          {[4, 3, 2, 1, 0].map((val) => (
            <label key={val} className={`${styles.option} ${filter.rate === String(val) ? styles.optionActive : ""}`}>
              <input
                type="radio"
                name="rate"
                value={String(val)}
                checked={filter.rate === String(val)}
                onChange={(e) => setFilter({...filter, rate: e.target.value})}
                className="form-check-input"
              />
              <Rate rate={val}/>
            </label>
          ))}
        </div>
      </div>

    </div>
  )
}

export default CoursesFilter
