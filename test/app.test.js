
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");

let server;
let baseURL;

before(async () => {
    server = app.listen(0);

    await new Promise(resolve => {
        server.once("listening", resolve);
    });

    const address = server.address();
    baseURL = `http://127.0.0.1:${address.port}`;
});

after(async () => {
    await new Promise((resolve, reject) => {
        server.close(error => {
            if (error) reject(error);
            else resolve();
        });
    });
});

test("GET / should return welcome message", async () => {
    const response = await fetch(baseURL);

    assert.equal(response.status, 200);

    const body = await response.text();

    //assert.equal(body, "Hello Rahul!");
    assert.equal(body, "Welcome to Rahul's Task Manager!");
});

test("GET /tasks should return task list", async () => {
    const response = await fetch(`${baseURL}/tasks`);

    assert.equal(response.status, 200);

    const tasks = await response.json();

    assert.equal(Array.isArray(tasks), true);
    assert.equal(tasks.length, 2);
});
test("GET /about should return application details", async () => {
    const response = await fetch(`${baseURL}/about`);

    assert.equal(response.status, 200);

    const body = await response.json();

    assert.equal(body.application, "Task Manager");
    assert.equal(body.version, "1.0.0");
});

test("GET /health should return success", async () => {
    const response = await fetch(`${baseURL}/health`);

    assert.equal(response.status, 200);

    const body = await response.json();

    assert.equal(body.status, "success");
});
