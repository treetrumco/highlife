const title = `Highlife Church - The Southern Highlands Newest Church`;
const short_title = "highlife-church";
const description = `Highlife Church - The Southern Highlands Newest Church`;
const favicon = "src/images/favicon.png";
const theme_color = "#3E90A9";

module.exports = {
    siteMetadata: {
        title: title,
        description: description
    },
    plugins: [
        `gatsby-plugin-react-helmet`,
        `gatsby-plugin-sharp`,
        `gatsby-plugin-typescript`,
        `gatsby-plugin-styled-components`,
        `gatsby-plugin-sass`,
        `gatsby-transformer-sharp`,
        `gatsby-transformer-remark`,
        {
            resolve: `gatsby-source-filesystem`,
            options: {
                name: `pages`,
                path: `${__dirname}/content/pages`
            }
        },
        {
            resolve: `gatsby-source-filesystem`,
            options: {
                name: `images`,
                path: `${__dirname}/src/images`
            }
        },
        {
            resolve: `gatsby-source-filesystem`,
            options: {
                name: `images`,
                path: `${__dirname}/static/images`
            }
        },
        {
            resolve: `gatsby-plugin-manifest`,
            options: {
                name: title,
                short_name: short_title,
                start_url: `/`,
                background_color: theme_color,
                theme_color: theme_color,
                display: `minimal-ui`,
                icon: favicon
            }
        },
        `gatsby-plugin-netlify-cms`
    ]
};
