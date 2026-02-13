import { type FC } from 'react'
import reactLogo from '../assets/react.svg'; /**3.1 */

const technos = ['Vite', 'React', 'Typescript', 'Javascript', 'CSS']

/**2.1 */
function getRandomString(array: Array<String>): String {
  return array[Math.floor(Math.random() * array.length)]
}

const Header: FC = () => {
  const techno = getRandomString(technos)

  return (
    <>
      <header>
        <img src={reactLogo} className="logo react" alt="React logo" />
        <h1>Bienvenue sur mon app React</h1>
        {/**2.2 */}
        <h2>Cette page utilise {techno}</h2>
      </header>
    </>
  )
}

export default Header;