# TeleHome

Multi-Operator Telecom Home Service Platform.

TeleHome connects customers who need telecom services with verified, authorized field agents who can visit their homes.

## Planned applications

- **Customer experience:** request a service, share an address/location with consent, track booking status, contact the assigned agent, and provide feedback.
- **Agent experience:** apply for verification, declare supported operators and authorized services, receive nearby requests, accept one booking, complete the visit, and view earnings.
- **Admin dashboard:** verify agents, manage service availability, monitor bookings, resolve complaints, and review platform/agent settlements.

## Initial service categories

- Mobile number port-in (MNP)
- New SIM request
- SIM replacement for lost/damaged SIM
- Prepaid recharge
- Telecom assistance

Only services an agent is authorized by the relevant telecom operator/distributor to perform may be offered. KYC, SIM issuance, MNP processing, and replacement must use the operator's approved process.

## Connectivity principle

The app will support normal online booking and queue requests locally when offline. For customers without mobile data, a separately provisioned voice/SMS channel (such as missed-call intake or IVR) may be integrated. A missed call alone does not provide a customer's name, address, or GPS location; those details must be collected later with consent. No app can deliver a request to the server when there is no available communication channel.

## Planned technical direction

- Android app: HTML, CSS, JavaScript, Capacitor
- Admin: responsive web dashboard
- Backend: Firebase Authentication, Firestore, Cloud Functions, Storage, and push notifications
- Location: consent-based location sharing and agent proximity matching
- Source control and build automation: GitHub

Technology choices will be validated during implementation. Never commit API keys, service-account files, OTPs, identity documents, or customer personal data to this repository.

## Development principles

1. Verify agents before they receive customer addresses.
2. Share only the minimum customer data needed for a booking.
3. Lock a booking transactionally so only one agent can accept it.
4. Keep platform fees and operator/distributor commissions as separate ledger entries.
5. Do not claim operator integrations until an authorized API or workflow is available.
6. Start with a test environment and synthetic data; do not use real customer KYC data during development.

## Current status

Project initialization only. No production backend, operator integration, payment processing, or released app exists yet.
