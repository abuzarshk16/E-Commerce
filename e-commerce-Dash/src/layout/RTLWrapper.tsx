import * as React from 'react';
export const RTLWrapper = ({ children }: { children: React.ReactNode }) => {
    React.useEffect(() => {
        document.documentElement.dir = 'ltr';
        document.documentElement.lang = 'en';
    }, []);

    return <div dir="ltr">{children}</div>;
};