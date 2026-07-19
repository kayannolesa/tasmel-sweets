# TasMel Sweets

The official single-page website for TasMel Sweets in Papauta, Apia, Samoa.

The site is a React frontend built with Vite, with:

- a responsive, accessible product showcase;
- five signature bolo de pote flavors;
- an interactive layer-by-layer jar story;
- a WhatsApp order handoff with a prefilled order message; and
- a Render Blueprint for one-click deployment.

The original visual design, responsive layout, CSS animations, hover interactions, and reduced-motion behavior are preserved in reusable React components.

## Deploy on Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https%3A%2F%2Fgithub.com%2Fkayannolesa%2Ftasmel-sweets)

The included `render.yaml` creates a Render Static Site, builds the React application, and publishes the generated `dist` directory.

For a manual setup in the Render dashboard, use:

- **Service type:** Static Site
- **Branch:** `main`
- **Build command:** `npm ci && npm run build`
- **Publish directory:** `dist`
- **Node version:** `24.18.0`

If the Render service already exists, update its Build Command and Publish Directory in the service's Settings page. Existing services do not automatically inherit every change from `render.yaml`.

## Local development

Install dependencies and start the Vite development server:

```sh
npm ci
npm run dev
```

Create and inspect a production build with:

```sh
npm run build
npm run preview
```

Run the source checks with:

```sh
npm run lint
```

## Order flow

The website does not store customer data. Submitting the order form creates a prefilled WhatsApp message to TasMel Sweets; the customer reviews and sends the message from WhatsApp.

## Updating business information

Flavor details and prices are in `src/data/flavors.js`. Page sections live in `src/components`, the interaction effects are in `src/hooks/usePageMotion.js`, and the preserved visual system is in `src/styles.css`. After changing them, run the checks, commit, and push to `main`; Render can automatically deploy the update when its GitHub credential is connected.
