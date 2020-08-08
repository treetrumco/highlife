/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/node-apis/
 */

const path = require("path");

exports.createPages = async ({ graphql, actions }) => {
    const result = await graphql(`
        {
            allFile(filter: { sourceInstanceName: { eq: "custom-pages" } }) {
                edges {
                    node {
                        childMarkdownRemark {
                            frontmatter {
                                slug
                            }
                        }
                    }
                }
            }
        }
    `);
    result.data.allFile.edges.forEach(({ node }) => {
        const { slug } = node.childMarkdownRemark.frontmatter;
        actions.createPage({
            path: slug,
            component: path.resolve("./src/templates/page.tsx"),
            context: {
                slug
            }
        });
    });
};
