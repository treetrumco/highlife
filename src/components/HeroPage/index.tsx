import React from "react";
import { Container } from "../global";
import styled from "styled-components";
import { md } from "../../constants/MediaQueries";
import Nav from "../nav";

import HeroBg from "../../images/hero-bg.jpg";

const Outer = styled.div`
    padding: 150px 0 50px;
    background-image: url(${HeroBg});
    background-size: cover;
    background-position: center;
    color: white;
    text-align: center;

    ${md} {
        padding: 150px 0 100px;
    }
`;

const HeroPage = (props: { title: string; subtitle?: string }) => {
    return (
        <div style={{ position: "relative" }}>
            <Nav />
            <Outer>
                <Container>
                    <h1>{props.title}</h1>
                    {!!props.subtitle && <h3>{props.subtitle}</h3>}
                </Container>
            </Outer>
        </div>
    );
};

export default HeroPage;
