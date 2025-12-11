# Google Forms-lite Application

A simple form builder and response collection application built with React (frontend) and Node.js/Express (backend).

## Features

- **Dynamic Form Generation**: Forms are generated from a JSON configuration file
- **Field Types**: Supports short text and single choice select fields
- **Form Validation**: Required field validation
- **Response Management**: Save and view all form submissions
- **Admin View**: Table view of all responses with timestamps
- **Responsive Design**: Works on desktop and mobile devices

## Project Structure

```
.
├── backend/
│   ├── server.js           # Express server
│   ├── form-config.json    # Form configuration
│   ├── package.json
│   └── render.yaml         # Render deployment config
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FormPage.js      # Form submission page
│   │   │   └── AdminPage.js     # Response viewing page
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   ├── package.json
│   └── render.yaml         # Render deployment config
└── README.md
```

## Local Development

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The backend will run on `http://localhost:3001`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory:
```
REACT_APP_API_URL=http://localhost:3001
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Deployment on Render

### Backend Deployment

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set the following:
   - **Root Directory**: `backend`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Environment**: Node
4. Add environment variable:
   - `NODE_ENV=production`
   - `PORT=3001` (or let Render assign it)

### Frontend Deployment

1. Create a new Web Service on Render
2. Connect your GitHub repository
3. Set the following:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npx serve -s build`
   - **Environment**: Node
4. Add environment variable:
   - `REACT_APP_API_URL=https://your-backend-url.onrender.com`
   - `NODE_ENV=production`

**Note**: Install `serve` package for production:
```bash
cd frontend
npm install --save-dev serve
```

Or use the `render.yaml` files provided for automatic deployment configuration.

## Customizing the Form

Edit `backend/form-config.json` to customize the form:

```json
{
  "title": "Your Form Title",
  "description": "Form description",
  "questions": [
    {
      "id": "question-id",
      "type": "short-text" | "single-choice",
      "label": "Question label",
      "required": true | false,
      "placeholder": "Placeholder text (for short-text)",
      "options": ["Option 1", "Option 2"] // for single-choice
    }
  ]
}
```

## API Endpoints

### GET `/api/form-config`
Returns the form configuration.

### POST `/api/responses`
Saves a form response.
Body: `{ "questionId": "answer", ... }`

### GET `/api/responses`
Returns all saved responses.

## Technologies Used

- **Frontend**: React, React Router
- **Backend**: Node.js, Express
- **Storage**: JSON file (for simplicity)
- **Hosting**: Render

