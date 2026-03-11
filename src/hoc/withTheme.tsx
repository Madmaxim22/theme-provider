import type { ThemeType } from "../types";

type ThemeProps = { theme: ThemeType };

function withTheme<P>(
    Component: React.ComponentType<P & ThemeProps>
) {
    const WithTheme: React.FC<P & ThemeProps> = (props) => {
        const { theme, ...restProps } = props;
        return <Component {...(restProps as P)} theme={theme} />;
    };

    const wrappedName = Component.displayName || Component.name || "Component";
    WithTheme.displayName = `WithTheme(${wrappedName})`;

    return WithTheme;
}

export default withTheme;