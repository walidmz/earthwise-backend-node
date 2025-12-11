import express from "express";
import cors from 'cors';
import * as dotenv from 'dotenv';
import morgan from 'morgan';
import path from 'path';
import connectDb from "./config/db.js";
import router from "./routes/routes.js";


const app = express();

const corsOptions = {
  origin:'*',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  allowedHeaders: 'Content-Type,Authorization',
  exposedHeaders: 'Access-Control-Allow-Origin', // Add this line
};

app.use(cors(corsOptions));


dotenv.config();

const hostname = process.env.SERVERURL;
const port = process.env.SERVERPORT;

app.use('/Public', express.static('Public'));

//info on req : GET /route ms -25
app.use(morgan("dev"));


connectDb();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

app.get("/api/*", function (req, res) {
  res.sendFile(path.join(__dirname, "build/index.html"), function (err) {
    if (err) {
      res.status(500).send(err);
      console.log(err);
    }
  });
});


app.listen(port, hostname, () => {
  console.log(`Server running on ${hostname}:${port}`);
});
