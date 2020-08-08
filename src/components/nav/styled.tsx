import styled from "styled-components";
import * as Colors from "../../constants/Colors";
import * as MediaQueries from "../../constants/MediaQueries";

export const Outer = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
`;

export const Inner = styled.div`
    display: flex;
    justify-content: center;
    padding: 24px 0 0;

    ${MediaQueries.md} {
        justify-content: flex-start;
    }
`;
