# Trouve Ton Artisan - ReactJS Application

This is a web application built with ReactJS that allows users to find and contact local artisans. It features a search functionality and a contact form that sends emails to the artisans. All of that for an Homework

## Project Setup

After cloning the repo:

```sh
npm install
```

### Compile and Hot-Reload for Development

To run the application in a development environment with hot-reloading, use the following command:

```sh
npm run dev
```

This will start the React development server.

### Compile and Minify for Production

To build the application for production, use the following command:

```sh
npm run build
```

This will create a `dist` folder with the optimized and minified files for deployment.

### MailDev for Email Testing

This project uses MailDev to test email functionality in a development environment. To use MailDev, you need to have it installed and running.

**To start the backend server:**

```sh
npm run server
```

This will start the Express server that handles email sending.

**To start MailDev:**

If you have MailDev installed globally, you can run:

```sh
maildev
```

Otherwise, you can install it as a development dependency:

```sh
npm install maildev -D
```

And then add a script to your `package.json`:

```json
"scripts": {
  "maildev": "maildev"
}
```

Then you can run:

```sh
npm run maildev
```

MailDev will provide a web interface (usually at `http://localhost:1080`) where you can see the emails sent by the application.

## Live Version

The production version of this application is not yet deployed.

## Technologies Used

*   ReactJS
*   Express
*   Nodemailer
*   MailDev
*   Vite
*   TypeScript
*   Sass
