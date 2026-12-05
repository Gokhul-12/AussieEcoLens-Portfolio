# AussieEcoLens

AussieEcoLens automatically tags Australian wildlife photos and videos by
species. Users can find media by species, tag count, or reverse image search and
subscribe to species alerts.

## Project credit

Built by Group 20 for Monash University's Cloud Computing and Security unit.
Gokhulraj Saravanan built the React and Vite frontend, including seven
authenticated workflows, Cognito sign-in, and previews for private S3 media.

## Architecture

- React and Vite serve the frontend.
- Amazon Cognito authenticates users. A Google Cloud Function forwards
  authenticated requests to AWS API Gateway.
- AWS Lambda handles inference and media workflows. S3 stores private media,
  DynamoDB stores metadata, and SNS handles species subscriptions.

## Run the frontend

1. In `frontend/`, copy `.env.example` to `.env.local` and fill in the Cognito
   settings and Google Cloud Function URL for your own deployment.
2. Run `npm ci` and `npm run dev` from `frontend/`.
3. For a production build, run `npm run build`.

The proxy requires `AWS_API_GATEWAY_URL`. The Lambda handlers use
deployment-specific environment variables for their AWS resources. The full
upload and inference workflow requires separately configured cloud services and
model weights. This standalone snapshot omits university reports, student
identifiers, media samples, and original deployment configuration.
