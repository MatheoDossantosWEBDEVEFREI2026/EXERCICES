import reactLogo from './assets/react.svg';

function getRandomString(array: Array<string>): string {
    return array[Math.floor(Math.random() * array.length)];
}

export default function Header() {
    return (
        <header>
            <img src={reactLogo} className="logo react" alt="React logo" />
            <h1>Bienvenue sur mon app React</h1>
            <h2>{getRandomString(["React", "Typescript", "Vite", "CSS"])}</h2>
        </header>
    );
}



