import React, { forwardRef } from "react";
import type { ThemeType } from "../types";

type ThemeProps = { theme: ThemeType };

function withTheme<P, R = unknown>(
    Component: React.ComponentType<P & ThemeProps & { ref?: React.Ref<R> }>
) {
    const WithTheme = forwardRef<R, P & ThemeProps>((props, ref) => {
        const { theme, ...restProps } = props;
        return <Component {...(restProps as P)} theme={theme} ref={ref} />;
    });

    const wrappedName = Component.displayName || Component.name || "Component";
    WithTheme.displayName = `WithTheme(${wrappedName})`;

    return WithTheme;
}

export default withTheme;