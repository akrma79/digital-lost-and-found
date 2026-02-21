## Deployment Instructions

### Deploying the Backend to Render

1.  **Sign up for Render**: Create an account at [https://render.com/](https://render.com/).
2.  **Create a New Web Service**:
    *   Click "New +" and select "Web Service".
    *   Connect your Git repository.
    *   Choose the `digital-lost-and-found` repository.
3.  **Configure the Service**:
    *   **Name**: Give your service a name (e.g., `digital-lost-and-found-api`).
    *   **Root Directory**: `server`
    *   **Environment**: `Node`
    *   **Build Command**: `npm install`
    *   **Start Command**: `node index.js`
4.  **Add Environment Variables**:
    *   Click on the "Environment" tab.
    *   Add your `MONGO_URI` and `JWT_SECRET` from your `.env` file.
5.  **Deploy**: Click "Create Web Service". Render will automatically build and deploy your application. Your API will be available at the URL provided by Render.

### Deploying the Frontend to Vercel

1.  **Sign up for Vercel**: Create an account at [https://vercel.com/](https://vercel.com/).
2.  **Create a New Project**:
    *   Click "Add New..." and select "Project".
    *   Import your Git repository.
    *   Choose the `digital-lost-and-found` repository.
3.  **Configure the Project**:
    *   **Framework Preset**: Vercel should automatically detect `Vite`.
    *   **Root Directory**: `client`
4.  **Add Environment Variables**:
    *   Go to the "Settings" tab and then "Environment Variables".
    *   You need to tell your frontend where the backend API is. Create a new variable:
        *   `VITE_API_URL`: The URL of your deployed Render backend (e.g., `https://digital-lost-and-found-api.onrender.com`).
5.  **Update Frontend Code to Use Environment Variable**:
    *   In `client/src/services/api.js`, change the `baseURL` to use the environment variable:
        ```javascript
        const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });
        ```
6.  **Deploy**: Click "Deploy". Vercel will build and deploy your React application.

After deployment, your Digital Lost & Found application will be live!
