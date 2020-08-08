import React from "react";
import { Link } from "gatsby";
import styled from "styled-components";
import { Container } from "../global";
import { md } from "../../constants/MediaQueries";

const Outer = styled.div`
    text-align: center;
    text-decoration: none;

    a {
        display: block;
        text-decoration: none;
        color: white;
        background-color: #e05e5e;
    }

    h5 {
        font-size: 16px;

        ${md} {
            font-size: 20px;
        }
    }
`;

const Inner = styled.div`
    padding: 24px 0;
`;

const AlertBar = () => {
    return (
        <Outer>
            <Link to="/our-response-to-coronavirus-covid-19">
                <Container>
                    <Inner>
                        <h5>Our reponse to Coronavirus (COVID-19)</h5>
                    </Inner>
                </Container>
            </Link>
        </Outer>
    );
};

export default AlertBar;
