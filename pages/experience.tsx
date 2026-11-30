import { Inter } from 'next/font/google'
import Work from '../components/work'

const CONSENSYS_START = new Date('2024/05/01')
const GOOGLE_START = new Date('2022/04/01')
const GOOGLE_END = new Date('2024/04/30')
const GDA_START = new Date('2018/06/01')
const GDA_END = new Date('2022/02/01')

const inter = Inter({ subsets: ['latin'] })

export function Content() {
  return (
    <div className="experience">
      <div
        className="work"
        style={{ display: 'flex', flexDirection: 'column' }}
      >
        <Work
          place="ConsenSys"
          title="Staff Software Engineer"
          start={CONSENSYS_START}
          desc={
            <>
              I work on the open source{' '}
              <a
                href="https://github.com/Consensys-Incorporated/ocap-kernel"
                target="_blank"
                rel="noreferrer"
              >
                ocap kernel
              </a>{' '}
              project.
            </>
          }
          details={[]}
        />
        <Work
          place="Google"
          title="Software Engineer"
          start={GOOGLE_START}
          end={GOOGLE_END}
          desc={
            <>
              <p>
                Maintained the open source{' '}
                <a
                  href="https://github.com/google/ml-metadata"
                  target="_blank"
                  rel="noreferrer"
                >
                  machine learning metadata library
                </a
                >.
              </p>
              <p>Monitored weekly rollout to production service.</p>
              <p>Endured on call duty.</p>
            </>
          }
          details={[
            'MLMD is a library which implements a bipartite multi-DAG database agnostically across multiple SQL dialects.',
          ]}
        />
        <Work
          place="Geometric Data Analytics"
          title="ML Engineer"
          start={GDA_START}
          end={GDA_END}
          desc={
            <>
              <p>
                R&amp;D for the{' '}
                <a href="https://www.energy.gov/" target="_blank" rel="noreferrer">
                  DoE
                </a>
                ,{' '}
                <a href="https://nga.mil" target="_blank" rel="noreferrer">
                  NGA
                </a>
                , and{' '}
                <a href="https://www.darpa.mil" target="_blank" rel="noreferrer">
                  DARPA
                </a>
                .
              </p>
              <p>Implemented a novel recursive RL algorithm.</p>
            </>
          }
          details={[
            'Collaborated with faculty from Duke University, N.C. State, and the University of Wisconsin on multiple research projects.',
          ]}
        />
      </div>
    </div>
  )
}

export default function Experience() {
  return (
    <main>
      <h1>Experience</h1>
      <Content />
    </main>
  )
}