# TasMel Sweets

The official single-page website for TasMel Sweets in Papauta, Apia, Samoa.

The site is a dependency-free static build with:

- a responsive, accessible product showcase;
- five signature bolo de pote flavors;
- an interactive layer-by-layer jar story;
- a WhatsApp order handoff with a prefilled order message; and
- a Render Blueprint for one-click deployment.

## Deploy on Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https%3A%2F%2Fgithub.com%2Fkayannolesa%2Ftasmel-sweets)

The included `render.yaml` creates a Render Static Site and publishes the repository root.

For a manual setup in the Render dashboard, use:

- **Service type:** Static Site
- **Branch:** `main`
- **Build command:** `echo "No build step required"`
- **Publish directory:** `.`

## Local preview

Open `index.html` directly in a browser, or serve the repository root with any static file server.

## Order flow

The website does not store customer data. Submitting the order form creates a prefilled WhatsApp message to TasMel Sweets; the customer reviews and sends the message from WhatsApp.

## Updating business information

Contact details, prices, flavors, social URLs, and order copy are all contained in `index.html`. After changing them, commit and push to `main`; Render can automatically deploy the update.
