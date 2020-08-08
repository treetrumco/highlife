[![Netlify Status](https://api.netlify.com/api/v1/badges/015fa632-4655-4bfd-95b1-b1a85b5f3d81/deploy-status)](https://app.netlify.com/sites/highlifechurch/deploys)

# Highlife Church (Static, Gatsby/Netlify)

Port to Gatsby of the Highlife Church website

## 🏃 Running

To simply get the dev site up and running, do the following:

1. Install node modules:

    ```
    npm install
    ```

2. Run the dev server:

    ```
    npm run start
    ```

## 🌏 NetlifyCMS locally

You can optionally run the NetlifyCMS (CMS used to edit content for this site) locally on your computer. This allows you to make bulk changes and experiment without cluttering your git history with a commit for every change.

To run NetlifyCMS locally:

1. Start the NetlifyCMS proxy server on your local machine

    ```shell
    npx netlify-cms-proxy-server
    ```

2. Change `static/admin/config.yml` to have the following value:
    ```yml
    local_backend: true
    ```
3. Finally, start the dev server as normal:

    ```
    npm run start
    ```

4. You will now be able to access NetlifyCMS by navigating your local server to `/admin`

## 🚀 Deploying

Deployments are completely handled by netlify - to push to production server, simply commit into the master branch.
