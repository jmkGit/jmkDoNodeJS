//create an express app
//require the Express module and create an instance of an Express app
const express = require ("express")
const app = express()

//use express-static middleware
//requires the use of the express.static middleware. 
//This allow to serve static files (such as HTML, CSS and JavaScript) from specified directory.
//In this case, the files will be served from a folder called public.
//The root URL is served by public/index.html.
app.use(express.static("public"))

//start the server listening for requests
//It either looks to see which port Heroku will use, or defaults to 3000 if you are running locally
app.listen(process.env.PORT  || 3000,
          () => console.log("server is running..."));
