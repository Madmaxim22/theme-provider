import type { ThemeType } from "../types";

interface ThemedButtonProps {
    theme: ThemeType;
    onClick: () => void;
    children: React.ReactNode;
}

function ThemedButton({theme, onClick, children}: ThemedButtonProps) {
    return <button className={`themed-button ${theme}`} onClick={onClick}>{children}</button>;
}

export default ThemedButton;