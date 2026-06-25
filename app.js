const express = require("express");
const path = require("path");
const logger = require("morgan");
const bodyParser = require("body-parser");
const neo4j = require("neo4j-driver");

const app = express();

// View Engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Middleware
app.use(logger("dev"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

// Neo4j Connection
const driver = neo4j.driver(
    "bolt://127.0.0.1:7687",
    neo4j.auth.basic("neo4j", "1234567890")
);

app.get("/", async (req, res) => {
    const session = driver.session();

    try {

        const result = await session.run(
            "MATCH (n:Movie) RETURN n LIMIT 25"
        );

        const movies = result.records.map(record => {
            const node = record.get("n");

            return {
                id: node.identity.low,
                title: node.properties.title || "",
                released: node.properties.released || "",
                tagline: node.properties.tagline || ""
            };
        });

        console.log(JSON.stringify(movies, null, 2));

        res.render("index", {
            movies
        });

    } catch (err) {

        console.error(err);

        res.status(500).send(err.message);

    } finally {

        await session.close();

    }
});

app.post("/movie/add", async (req, res) => {
    const session = driver.session();

    const name = req.body.movie_name;
    const year = parseInt(req.body.movie_year);

    try {

        await session.run(
            `
            CREATE (m:Movie {
                title: $title,
                released: $released
            })
            `,
            {
                title: name,
                released: year
            }
        );

        console.log("Movie Added:", name);

        res.redirect("/");

    } catch (err) {

        console.error(err);
        res.status(500).send(err.message);

    } finally {

        await session.close();

    }
});

app.post("/movie/add", async (req, res) => {

    const session = driver.session();

    const movie = req.body.movie_name;
    const year = parseInt(req.body.movie_year);
    const actor = req.body.actor_name;

    try {

        await session.run(
            `
            MERGE (m:Movie {title:$movie})
            SET m.released=$year

            MERGE (a:Actor {name:$actor})

            MERGE (a)-[:ACTED_IN]->(m)
            `,
            {
                movie,
                year,
                actor
            }
        );

        res.redirect("/");

    } catch(err){

        console.log(err);
        res.status(500).send(err.message);

    } finally{

        await session.close();

    }

});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});