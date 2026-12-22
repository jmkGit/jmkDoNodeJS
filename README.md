# jmkDoNodeJS

A small Lorem Ipsum generator served by a Node.js / Express app, set up for deployment on Heroku.

Pick how many paragraphs you want (1–20), click **Generate**, then **Copy** to put the text on your clipboard.

## Project structure

```
jmkServer.js        Express server: serves the files in public/
public/index.html   The generator page (served at /)
public/script.js    Generate and Copy button logic (jQuery)
public/styles.css   Page styles
Procfile            Tells Heroku how to start the app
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

## Deploy to Heroku

The `Procfile` starts the app with `node jmkServer.js`, and the server listens on the port Heroku provides in `PORT`.

With the Heroku CLI:

```sh
heroku login
heroku create            # or: heroku git:remote -a <your-app-name>
git push heroku master
```

Alternatively, connect the Heroku app to this GitHub repository from the app's **Deploy** tab and deploy the `master` branch from there.
