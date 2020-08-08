import React, { Fragment } from "react";
import GlobalStyles from "./GlobalStyles";
import SEO from "./seo";
interface Props {
    children: React.ReactNode;
}

const Layout = ({ children }: Props) => {
    return (
        <Fragment>
            <SEO />
            <GlobalStyles />
            {children}
        </Fragment>
    );
};

export default Layout;
