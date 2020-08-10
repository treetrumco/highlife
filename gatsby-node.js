/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.org/docs/node-apis/
 */

const path = require("path");

exports.createPages = async ({ graphql, actions }) => {
    // Add custom pages
    const result = await graphql(`
        {
            allFile(filter: { sourceInstanceName: { eq: "custom-pages" } }) {
                edges {
                    node {
                        name
                    }
                }
            }
        }
    `);
    result.data.allFile.edges.forEach(({ node }) => {
        const slug = node.name;
        actions.createPage({
            path: slug,
            component: path.resolve("./src/templates/page.tsx"),
            context: { slug }
        });
    });

    // Add video pages
    const videos = await graphql(`
        {
            allFile(filter: { sourceInstanceName: { eq: "videos" } }) {
                edges {
                    node {
                        name
                    }
                }
            }
        }
    `);
    videos.data.allFile.edges.forEach(({ node }) => {
        const slug = node.name;
        actions.createPage({
            path: `videos/${slug}`,
            component: path.resolve("./src/templates/video.tsx"),
            context: { slug }
        });
    });
};
