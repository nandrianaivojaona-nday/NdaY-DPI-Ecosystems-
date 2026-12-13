# TVE Core gateway setup

The route `POST /api/tve/evaluate` is for authenticated server-to-server sector calls. It checks the bearer token before parsing a request and accepts only the registered sector sources `NdaY'Fako`, `NdaY'Tantsaha`, and `NdaY'Tsidika`.

Configure these server-only environment variables in the deployment environment:

- `TVE_CORE_ENDPOINT`: the verified TVE Core V3 evaluation endpoint.
- `TVE_GATEWAY_TOKEN`: a high-entropy shared token used by trusted sector servers and the upstream TVE service.
- `TVE_INSTITUTION_ID`: the institution identifier assigned by the receiving TVE service.
- `TVE_INSTITUTION_NAME`: optional display name; defaults to NdaY' Individual Enterprise.

Never prefix these variables with `NEXT_PUBLIC_`. The gateway forwards the institution ID and name, sector source, ecosystem version and TVE version as headers. It sends census proxy snapshots and environmental telemetry alongside the sector evidence; the gateway does not invent a viability score when evidence is absent. A missing endpoint or sovereignty identity returns a configuration error instead of creating a local assessment.

Operator dashboard access is tied to Firebase Authentication UIDs and an administrator-provisioned `operators/{uid}` document with `active: true` and a `role` of `operator` or `operator_admin`. Staff access continues to use administrator-provisioned `staff/{uid}` records. Email addresses alone do not grant privileges.
