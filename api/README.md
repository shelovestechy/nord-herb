# NordHerb API

Small Java and Spring Boot backend for NordHerb's plant identification beta.

The phone app sends one JPEG or PNG image here. The API validates the upload, keeps the private provider key on the server and returns three possible matches. Images aren't stored by this application.

## Two modes

- Without `PLANTNET_API_KEY` the API returns clearly labelled demo data.
- With `PLANTNET_API_KEY` it calls the Pl@ntNet single-species identification API.

The default beta limit is five identifications per device or IP address each UTC day. This in-memory limit is fine for a small private beta. A public version will need persistent storage and stronger abuse protection. Nothing says field botany like eventually needing rate limiting.

## Run locally

Requirements: Java 21. The included Maven wrapper downloads Maven automatically.

```powershell
.\mvnw.cmd spring-boot:run
```

Health check: `http://localhost:8080/actuator/health`

Run tests:

```powershell
.\mvnw.cmd test
```

Copy `.env.example` values to your own environment. Never commit a real API key.

## Deploy the beta

The repository root contains `render.yaml` and this folder contains the Dockerfile. In Render, create a new Blueprint from the GitHub repository. Render asks for `PLANTNET_API_KEY` during the first setup because the value is deliberately marked `sync: false`.

The free beta service can sleep when it isn't being used so the first identification after a quiet period may take a moment. This is acceptable for friendly testing. A public release will need a more permanent service and persistent rate-limit storage.

The private beta is running at `https://nordherb-api.onrender.com`. The mobile app uses this address by default. `EXPO_PUBLIC_API_URL` can override it for local development.

## Endpoint

`POST /api/v1/identifications`

Multipart fields:

- `image`: JPEG or PNG, maximum 10 MB
- `language`: `fi` or `en`

Optional header: `X-Device-ID`. Without it the beta limit uses the remote IP address.

## Sources

- [Spring Boot system requirements](https://docs.spring.io/spring-boot/system-requirements.html)
- [Pl@ntNet single-species identification API](https://my.plantnet.org/doc/api/identify)
- [Pl@ntNet API terms of use](https://my.plantnet.org/terms_of_use)
