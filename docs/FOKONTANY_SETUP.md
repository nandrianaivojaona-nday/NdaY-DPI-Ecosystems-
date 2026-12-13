# Fokontany registry setup

Provision each territorial operator in Firebase Authentication, then create `fokontanyAccess/{uid}` from an administrator account in the Firebase console. Client writes to access profiles are denied.

The access document requires:

```json
{
  "active": true,
  "role": "supervisor",
  "nodeIds": ["your-fokontany-node-id"]
}
```

Supported roles are `territorial_admin`, `supervisor`, and `registrar`. A territorial administrator creates node records. Assigned supervisors can update their own nodes; assigned supervisors and registrars can link household QR metadata. Household documents are scoped to an assigned node, and the rules allow updates only to QR metadata and its update timestamp. Do not store identity credentials or sensitive personal details in QR payloads; QR values should reference the protected registry record.

The web client enables Firestore's persistent IndexedDB cache. Cached data may be available offline on that device and pending writes synchronize after reconnection. Follow the device's physical security and data-retention policy for shared field devices.
