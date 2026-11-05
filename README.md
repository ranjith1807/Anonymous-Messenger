# Anonymous Messenger

A small React web app for sending a message to a person and viewing recent messages. Visitors enter a name and message; the app stores submissions in Firebase Realtime Database and displays up to the five latest messages.

> **Privacy note:** The app asks for and displays the sender's name, so messages are not anonymous in the strict sense. Messages are sent to the configured Firebase database. Do not submit sensitive or private information.

## Features

- Message form with basic required-field and minimum-length validation
- Firebase Realtime Database integration for message submission and retrieval
- Displays the five most recent messages
- Responsive, gradient-based interface

## Tech stack

- React 19
- Vite
- JavaScript and CSS
- Axios
- Firebase Realtime Database (REST API)

## Getting started

### Requirements

- Node.js and npm
- Access to a Firebase Realtime Database configured for the app

### Install and run locally

```bash
git clone https://github.com/ranjith1807/Anonymous-Messenger.git
cd Anonymous-Messenger
npm install
npm run dev
```

Open the local URL printed by Vite in your terminal.

### Available scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Firebase configuration

The Firebase Realtime Database REST URL is currently hard-coded in `src/components/Form.jsx` and `src/components/MessageList.jsx`. Both components use the same database path. To use your own database, update the URL in both files and make sure its Firebase security rules allow the intended reads and writes. Avoid exposing sensitive data or enabling unrestricted database access in production.

## Project structure

```text
src/
  components/
    Form.jsx        Message form and Firebase submission
    MessageList.jsx Fetches and displays recent messages
  App.jsx           Composes the form and message list
  App.css           App layout and visual styles
  main.jsx          React application entry point
public/             Static assets
index.html          Vite HTML entry point
```

## Limitations

- The sender's name is collected and shown with the message; this is not anonymous messaging.
- The client currently uses a fixed Firebase database URL.
- Messages are fetched when the page loads; the list is not live-updating.
- The form validates input in the browser, but production deployments should also validate and protect writes at the database/backend level.
