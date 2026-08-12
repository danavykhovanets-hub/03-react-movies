import styles from './Loader.module.css';

export default function Loader() {
  return (
    <div className={styles.loader}>
      <p className={styles.text}>Loading movies, please wait...</p>
    </div>
  );}