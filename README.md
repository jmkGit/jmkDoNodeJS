# jmkDoNodeJS

A small Lorem Ipsum generator served by a Node.js / Express app, deployed on Render.

Pick how many paragraphs you want (1–20), click **Generate**, then **Copy** to put the text on your clipboard.

## Project structure

```
jmkServer.js        Express server: serves the files in public/
public/index.html   The generator page (served at /)
public/script.js    Generate and Copy button logic (jQuery)
public/styles.css   Page styles
Procfile            Start command for Heroku (Render uses npm start)
package.json        Dependencies (Express 5) and the start script
```

## Requirements

- Node.js 18 or newer (Express 5 requires it)
- npm

## Run locally

```sh
npm install
npm start
```

Then open http://localhost:3000. Set the `PORT` environment variable to use a different port.

## Deployment (Render)

The app is deployed on [Render](https://render.com) as a Web Service connected to this GitHub repository:

- **Build command:** `npm install`
- **Start command:** `npm start`
- **Instance type:** Free

Every push to `master` redeploys the app automatically. The server listens on the port Render provides in `PORT`.

On the free plan the app sleeps when idle, so the first request after a while can take about 30 seconds.

### Heroku (alternative)

The `Procfile` (`web: node jmkServer.js`) is kept so the app can also run on Heroku:

```sh
heroku login
heroku create            # or: heroku git:remote -a <your-app-name>
git push heroku master
```
