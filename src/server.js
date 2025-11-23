import http from "http";

import { jsonHandler } from "./middlewares/jsonHandler.js";

const PORT = 3333;
const HOST = 'localhost';

async function listener(request, response) {
    await jsonHandler(request, response);
    console.log(request.body);
}

try {

    http.createServer(listener).listen(PORT, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});
    
} catch (error) {
    console.log('Error starting server:', error);
}

