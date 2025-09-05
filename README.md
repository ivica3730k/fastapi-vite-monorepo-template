# FastAPI + Vite Monorepo Template with automatically generated Typescript API Types from Backend API Endpoints

This repository provides a monorepo template that combines FastAPI for the backend and Vite for the frontend. It includes automatic generation of TypeScript API types from FastAPI endpoints, ensuring type safety and ease of communication between the frontend and backend developers.

In addition to the automated TypeScript types generation, this template also includes a Dockerfile for both the backend and frontend, as well as a docker-compose file to easily start both servers in development mode using a single command.

Frontend:
![alt text](./readme_images/image.png)
Backend:
![alt text](./readme_images/image2.png)

## Development

### Install python requirements

#### Create and activate virtual environment in the backend directory
This template uses Python 3.12

```bash
cd backend
python3.12 -m venv venv
source venv/bin/activate
```

#### Install requirements

```bash
pipenv install .
```

### Install npm packages in the frontend directory
This template uses Node.js 22
```bash
cd frontend
npm install
```
### Starting the development servers
In separate terminal windows, start the backend and frontend development servers. Or even better, use docker-compose to start both servers with a single command.

#### Recomended: Use docker-compose to start both backend and frontend development servers
Docker-compose file is provided and set up in the root directory for your convenience. Both backend and frontend have `Dockerfile-dev` files for development purposes.

The frontend and backend folders are mounted as volumes in the respective containers, allowing for live code changes without needing to rebuild the Docker images.

```bash
docker-compose up --build
```

#### Start the FastAPI backend development server
```bash
cd backend
source venv/bin/activate
python3.12 main.py
```

#### Start the Vite frontend development server
```bash
cd frontend
npm run dev
```

### Installing pre-commit hooks
This template uses pre-commit hooks to ensure code quality and consistency. This will disallow you to push code that does not meet the defined standards.

To install the pre-commit hooks, run the following command in the root directory:

```bash
pre-commit install
```

### Converting Backend API Endpoints to Typescript Types
FastAPI uses Pydantic models to define request and response schemas. This template includes a script that converts these Pydantic models into TypeScript types, which are then used in the frontend to ensure type safety when making API calls. For this to work, your Pydantic models must be exposed to the API endpoints so that they can be discovered by the script.

To generate TypeScript types from the FastAPI backend, run the following command in the root directory:

```bash
./generate_types_from_pydantic_dtos.sh
```

This scripts calls a subscript in the backend directory that creates the OpenAPI json schema file, and then calls the script in the frontend directory to generate the TypeScript types from this schema. Currently, scripts are set to delete the OpenAPI schema file after the types are generated, but you can modify this behavior if you want to keep the schema file for other purposes.
