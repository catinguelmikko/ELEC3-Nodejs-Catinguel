# ELEC3 – Node.js Programming

**Name:** Mikko Catinguel  
**Section:** IV-BSIT C  
**Course:** ELEC 3 – Node.js Programming

## Project Overview

This repository contains the Set 1 and Set 2 self-paced learning activities for ELEC 3 Node.js Programming. These activities demonstrate package management, modules, file operations, HTTP servers, REST APIs, and middleware.

---

## SET 1 – Node.js Fundamentals

### N1 – Node.js Setup and npm

Demonstrates Node.js installation, npm scripts, dependencies, and development dependencies.

[Activity Folder](set1/n1-setup/)

**Run commands:**

`cd set1/n1-setup`

`npm install`

`npm start`

![N1 Output](set1/n1-setup/screenshots/03_npm_start.png)

### N2 – Modular Calculator

A command-line calculator that uses separate modules to perform arithmetic operations and calculate averages.

[Activity Folder](set1/n2-calculator/)

**Run commands:**

`cd set1/n2-calculator`

`node index.js add 12 8`

`node index.js subtract 20 5`

`node index.js multiply 6 4`

`node index.js divide 100 5`

`node index.js average 80 90 100`

![N2 Output](set1/n2-calculator/screenshots/01_addition.png)

### N3 – File Manager

A command-line file management program using the built-in fs and path modules to create, read, update, delete, and list text files.

[Activity Folder](set1/n3-file-manager/)

**Run commands:**

`cd set1/n3-file-manager`

`node index.js create demo.txt "Sample content"`

`node index.js read demo.txt`

`node index.js update demo.txt "Additional content"`

`node index.js list`

`node index.js delete demo.txt`

![N3 Output](set1/n3-file-manager/screenshots/05_list_files.png)

---

## SET 2 – Web Servers and APIs

### N4 – Basic HTTP Server

A web server using the built-in HTTP module of Node.js. It provides Home, About, Contact, and 404 Not Found pages.

[Activity Folder](set2/n4-server/)

**Run commands:**

`cd set2/n4-server`

`node index.js`

**Server URL:** http://localhost:8000

![N4 Home Page](set2/n4-server/screenshots/n4_home.png)

### N5 – Course Management REST API

A REST-style API using Express that performs CRUD operations on course records stored in an array.

[Activity Folder](set2/n5-api/)

**Run commands:**

`cd set2/n5-api`

`npm install`

`npm start`

**API URL:** http://localhost:8000/api/courses

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/courses | Retrieve all courses |
| GET | /api/courses/:id | Retrieve a specific course |
| POST | /api/courses | Create a course |
| PUT | /api/courses/:id | Update a course |
| DELETE | /api/courses/:id | Delete a course |

![N5 API Output](set2/n5-api/screenshots/n5_get_all_courses.png)

### N6 – Middleware and API Testing

An extended version of the REST API that uses custom logger middleware and JSON response middleware.

[Activity Folder](set2/n6-middleware/)

**Run commands:**

`cd set2/n6-middleware`

`npm install`

`npm start`

**API URL:** http://localhost:8000/api/courses

The logger records the HTTP method, requested URL, and date and time of incoming requests. The JSON middleware sets the response Content-Type header.

![N6 API Output](set2/n6-middleware/screenshots/n6_get_all_courses.png)

![N6 Logger Output](set2/n6-middleware/screenshots/n6_logger_output.png)

---

## Technologies Used

- JavaScript
- Node.js
- npm
- Express.js
- Postman
- Visual Studio Code
- Git
- GitHub

## Author

Mikko Catinguel  
IV-BSIT C  
ELEC 3 – Node.js Programming