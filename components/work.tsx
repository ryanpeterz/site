import type { ReactNode } from 'react'
import styles from './work.module.css'

export interface Props {
  place: string
  title: string
  start: Date
  end?: Date
  desc: ReactNode
  details: Array<string>
}

export default function Work(props: Props) {
  return (
    <div className={styles.card}>
      <div className={styles.cardTitleLine}>
        <div className={styles.cardTitleText}>{props.title}</div>
        <div className={styles.atSign}> @ </div>
        <div className={styles.cardTitleText}>{props.place}</div>
      </div>
      <p className={styles.cardSubtitle}>
        {props.start.getFullYear() +
          ' -> ' +
          (props.end ? props.end.getFullYear() : 'present')}
      </p>
      <div className={styles.cardBody} style={{ width: 'fit-content' }}>
        {props.desc}
      </div>
      <div className={styles.detail}>{props.details.join(' ')}</div>
    </div>
  )
}