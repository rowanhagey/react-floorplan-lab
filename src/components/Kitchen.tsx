import styles from './Kitchen.module.css';
import Oven from './Oven';
import Sink from './Sink';

function Kitchen() {
  return (
    <div className={styles.kitchen}>
      <p>Kitchen</p>
      <Oven />
      <Sink />
    </div>
  );
}

export default Kitchen;