# SiteContentSearch Frontend

This is the React frontend for the SiteContentSearch project. It provides a user interface to interact with the backend API for searching and indexing web page content using Milvus and transformer-based embeddings.

## Prerequisites

- Node.js (v14 or higher recommended)
- npm (comes with Node.js)

## Getting Started

### 1. Install Dependencies

In the `frontend` directory, run:

```sh
npm install
```

### 2. Start the Development Server

```sh
npm start
```

This will run the app in development mode.  
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.  
You may also see any lint errors in the console.

### 3. Build for Production

To build the app for production to the `build` folder:

```sh
npm run build
```

This bundles React in production mode and optimizes the build for the best performance.

### 4. Run Tests

To launch the test runner in interactive watch mode:

```sh
npm test
```

## API Integration

The frontend is designed to communicate with the backend API (see backend README for setup).  
Make sure the backend server is running and accessible (default: `http://localhost:8000`).

You may need to configure the API endpoint in your frontend code (e.g., in an `.env` file or directly in your API utility functions).

## Customization

- You can modify components and styles as needed for your use case.
- For advanced configuration, see the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

## Deployment

See [deployment instructions](https://facebook.github.io/create-react-app/docs/deployment) for deploying your React app.

---

For any issues, please open an issue or contact the maintainer.
