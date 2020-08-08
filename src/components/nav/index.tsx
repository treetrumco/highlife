import React from "react";
import { Outer, Inner } from "./styled";
import { Container } from "../global";
import { Link } from "gatsby";
import Logo from "../../images/logo.svg";

const Nav = () => {
    return (
        <Outer>
            <Container>
                <Inner>
                    <Link to="/">
                        <img src={Logo} alt="Highlife Church Logo" />
                    </Link>
                </Inner>
            </Container>
        </Outer>
    );
};

export default Nav;
