import React from "react";

interface Props {
    children: React.ReactChild;
}

const Layout = ({ children }: Props) => {
    return <div className="page">{children}</div>;
};

export default Layout;
