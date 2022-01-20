const fs = require("fs");
const path = require("path");

const title = `Highlife Church - The Southern Highlands Newest Church`;
const short_title = "highlife-church";
const description = `Highlife Church - The Southern Highlands Newest Church`;
const favicon = "src/images/favicon.png";
const theme_color = "#3E90A9";

const customPagesExist = fs.existsSync(
    path.join(__dirname, "./content/custom-pages")
);

module.exports = {
    siteMetadata: {
        title: title,
        description: description
    },
    plugins: [
        `gatsby-plugin-react-helmet`,
        `gatsby-plugin-sharp`,
        {
            resolve: `gatsby-plugin-typescript`,
            options: {
                include: `${__dirname}/src/custom.d.ts`
            }
        },
        `gatsby-plugin-styled-components`,
        `gatsby-transformer-sharp`,
        `gatsby-transformer-remark`,
        {
            resolve: `gatsby-source-filesystem`,
            options: {
                name: `pages`,
                path: `${__dirname}/content/pages`
            }
        },
        customPagesExist
            ? {
                  resolve: `gatsby-source-filesystem`,
                  options: {
                      name: `custom-pages`,
                      path: `${__dirname}/content/custom-pages`
                  }
              }
            : false,
        {
            resolve: `gatsby-source-filesystem`,
            options: {
                name: `videos`,
                path: `${__dirname}/content/videos`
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
    ].filter(Boolean)
};
