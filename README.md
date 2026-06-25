# Neo4j Movie Management System

A simple Movie Management application built with **Node.js**, **Express.js**, **Neo4j**, and **EJS**. The application allows users to create Movies, Actors, and relationships between them using the Neo4j Graph Database.

---

# Features

- Add new movies
- Add actors
- Create `ACTED_IN` relationships
- View all movies
- View actors for each movie
- Graph database using Neo4j
- Server-side rendering using EJS

---

# Technology Stack

- Node.js
- Express.js
- Neo4j Driver 6.x
- Neo4j Desktop
- EJS
- Body Parser
- Morgan

---

# Project Structure

```
neo4j/
│
├── app.js
├── package.json
├── package-lock.json
│
├── views/
│   └── index.ejs
│
├── public/
│
└── node_modules/
```

---

# Installation

Clone the project

```bash
git clone <repository-url>
```

Go into the project

```bash
cd neo4j
```

Install dependencies

```bash
npm install
```

---

# Required Packages

```bash
npm install express
npm install ejs
npm install neo4j-driver
npm install body-parser
npm install morgan
npm install nodemon --save-dev
```

---

# Start Neo4j

Open **Neo4j Desktop**

Create a Local Instance

Start the Database

Connection URI

```
bolt://127.0.0.1:7687
```

Username

```
neo4j
```

Password

```
1234567890
```

---

# Run the Application

```bash
nodemon app.js
```

or

```bash
node app.js
```

Server

```
http://localhost:3000
```

---

# Movie Node

```cypher
(:Movie {
    title:"The Matrix",
    released:1999,
    tagline:"Welcome to the Real World"
})
```

---

# Actor Node

```cypher
(:Actor {
    name:"Keanu Reeves"
})
```

---

# Relationship

```
(:Actor)-[:ACTED_IN]->(:Movie)
```

Example

```cypher
MATCH (a:Actor {name:"Keanu Reeves"})
MATCH (m:Movie {title:"The Matrix"})
MERGE (a)-[:ACTED_IN]->(m);
```

---

# Insert Movie with Actor

```cypher
MERGE (m:Movie {title:"The Matrix"})
SET m.released=1999

MERGE (a:Actor {name:"Keanu Reeves"})

MERGE (a)-[:ACTED_IN]->(m)
```

---

# Fetch Movies

```cypher
MATCH (m:Movie)
RETURN m
```

---

# Fetch Actors

```cypher
MATCH (a:Actor)
RETURN a
```

---

# Fetch Movie with Actor

```cypher
MATCH (a:Actor)-[:ACTED_IN]->(m:Movie)
RETURN
a.name AS Actor,
m.title AS Movie,
m.released AS Released
```

---

# Routes

## Home

```
GET /
```

Display all Movies

---

## Add Movie

```
POST /movie/add
```

Request Body

```json
{
    "movie_name":"The Matrix",
    "movie_year":1999,
    "actor_name":"Keanu Reeves"
}
```

---

# Example Graph

```
Keanu Reeves
      |
      | ACTED_IN
      |
The Matrix

Carrie-Anne Moss
      |
      | ACTED_IN
      |
The Matrix

Laurence Fishburne
      |
      | ACTED_IN
      |
The Matrix
```

---

# Future Improvements

- Update Movies
- Delete Movies
- Update Actors
- Delete Actors
- Movie Search
- Actor Search
- Director Nodes
- Genre Nodes
- User Authentication
- Pagination
- Bootstrap UI
- REST API
- Graph Visualization
- Docker Support

---

# License

MIT License

---

# Author

Developed using

- Node.js
- Express.js
- Neo4j Graph Database
- EJS
