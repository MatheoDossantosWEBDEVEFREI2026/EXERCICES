import type { ReactNode } from 'react';

type TabButtonProps = {
    children: ReactNode;
};

export default function TabButton({ children }: TabButtonProps) {
    function handleClick() {
        console.log("Hello World");
    }

    return (
        <li>
            <button onClick={handleClick}>{children}</button>
        </li>
    );
}
