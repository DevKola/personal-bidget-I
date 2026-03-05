import express from 'express';
import bodyParser from 'body-parser';
import cors, {type CorsOptions} from 'cors';

const app = express();

const allowedOrigin = ['http;//localhost:3000'];

const options: CorsOptions = {
    origin: allowedOrigin,
    allowedHeaders: ['Content-Type'],
    methods: ['GET', 'POST', 'PUT', "DELETE"],
    credentials: true,
}
app.use(cors(options));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.status(200).send({
        message: 'Hello World!',
    })
})

export default app;
