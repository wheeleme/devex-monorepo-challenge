import React from 'react'
import styles from './css/AnimatedComponents.module.css'

const AnimatedComponents: React.FC = () => {
    return (
        <div className={styles.container}>
            <h4>Animated Components</h4>
            <div className={styles.row}>
                <div className={styles.circle} />
                <div className={styles.square} />
                <div className={styles.bar} />
            </div>
            <div className={styles.counter}>Animation Counter: —</div>
            <small className={styles.note}>
                No JS loop; CSS keyframes with compositor\-friendly transforms.
            </small>
        </div>
    )
}

export default AnimatedComponents