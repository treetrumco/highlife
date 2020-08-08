import React from "react";
import Layout from "../components/layout";
import { graphql } from "gatsby";
import PageContent from "../components/PageContent";
import Nav from "../components/nav";
import HeroPage from "../components/HeroPage";

const IndexPage = props => {
    const {
        frontmatter: { title },
        html
    } = props.data.file.childMarkdownRemark;
    return (
        <Layout>
            <Nav />
            <HeroPage title={title}></HeroPage>
            <PageContent content={html}></PageContent>
        </Layout>
    );
};

export const query = graphql`
    query($slug: String!) {
        file(sourceInstanceName: { eq: "custom-pages" }, name: { eq: $slug }) {
            name
            childMarkdownRemark {
                frontmatter {
                    title
                }
                html
            }
        }
    }
`;

export default IndexPage;
