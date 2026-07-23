# Model Risk Evaluation Room

## One-sentence benefit

Model Risk Evaluation Room gives organisations one clear place to review important AI systems before they are approved for use.

## Live demo

[Watch the verified product walkthrough](docs/demo.webm).

## Screenshots

![Model Risk Evaluation Room overview](docs/screenshot.png)

## Main features

- See every AI model and its review stage.
- Search by system, responsible team or status.
- Add a new model evaluation with required information.
- Move an evaluation from draft to review and approval.
- See high-priority work that needs human attention.
- Use separate evaluation and purpose pages.

## Technology used

React powers the browser application. Java and Spring Boot provide the shared service that stores and checks evaluations.

## Installation instructions

Install Java 21 or newer, Maven, Node.js and npm. Start the Java service with `cd backend && mvn spring-boot:run`. In another terminal run `npm ci && npm run dev`, then open the local address shown on screen.

## Commercial licensing/contact

This portfolio demonstration is not offered under an open-source licence. Contact Amitesh2022 through GitHub to discuss business use or a commercial licence.

## Business problem and users

Important AI systems need clear ownership, evidence and human approval. This product is useful for risk teams, legal reviewers, product owners and managers who decide whether a model is ready for controlled use.

## Key workflows

Users can review the model register, search for a system, add a new evaluation and move it through human review to approval.

## React highlights

React provides separate pages, forms, searchable lists and immediate screen updates. Shared information stays consistent as users move between pages, and automated checks protect the main evaluation journey.

## Java backend highlights

The Spring Boot service lists, searches, creates and updates model evaluations. It checks incoming information, returns clear errors, provides a health check and includes automated Java tests.

## Architecture and state flow

The browser calls the Java service on port 8081. The service checks and stores each evaluation, then returns the saved result so the model register refreshes.

## Accessibility and responsive behaviour

Clear headings, labels, status text and keyboard-friendly controls make the product easier to use. The layout adapts to laptops, tablets and smaller screens.

## Verification commands

Run `npm test`, `npm run lint`, `npm run build` and `cd backend && mvn test package`.

## Project structure

The `src` folder contains the React pages and application state. The `backend` folder contains the Java service. The `docs` folder contains the verified screenshot and video.

## Tradeoffs

Sample information is kept in memory so the demonstration is easy to run. A real service would use protected storage, identity controls, evidence attachments and a complete audit history.

## Roadmap

Future work could add reviewer comments, evidence uploads, risk questionnaires, access roles, decision deadlines and exportable review reports.
