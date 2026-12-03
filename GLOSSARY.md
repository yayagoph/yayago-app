# Glossary

Terms used across Yayago's code, UI and conversations. Code identifiers are in `backticks`.

**Yaya** (`Yaya`): A caregiver offering childcare through Yayago: a nanny, babysitter or stay-in helper. "Yaya" is the word the UI uses. Avoid "nanny", "sitter" or "helper" in UI copy.

**Parent**: The person looking for and booking a yaya. In v1 the parent is the only user of the app.

**Family Profile** (`FamilyProfile`): What a parent tells yayas about their household: parent name, Cebu area, children (name, age, allergies/medical notes), emergency contact, preferred booking type, schedule needs and special care needs. A parent must have one before sending a booking request.

**Booking Type** (`BookingType`): The kind of care being requested:

- **One-time babysitting** (`one-time`): a few hours on a specific date, charged hourly.
- **Stay-out** (`stay-out`): the yaya comes daily and goes home at night, charged daily or monthly.
- **Stay-in** (`stay-in`): the yaya lives with the family, charged monthly.

Emergency or same-day care is deliberately not a booking type yet.

**Rate Type** (`RateType`): How a yaya charges: `hourly`, `daily` or `monthly`, in whole Philippine pesos (₱). A yaya may offer several. The rate used for a booking follows its booking type (see `priceForBookingType`).

**Booking Request** (`BookingRequest`): A parent's request for a specific yaya, booking type and start date (plus times for one-time care). Starts as `pending`. The yaya may accept or decline it, and the parent may cancel it while it's pending. Chat with a yaya opens only after a booking request exists.

**Trust Badge** (`TrustBadge`): A check a yaya has passed and that is shown on their profile:

- **Valid ID**: a government-issued ID has been checked.
- **NBI Clearance**: a National Bureau of Investigation clearance (no criminal record).
- **Barangay Clearance**: a good-standing certificate from the yaya's barangay.
- **TESDA Certified**: holds a TESDA caregiving or childcare certificate.
- **CPR / First Aid**: trained in CPR or first aid.

In v1, badges are sample data and nothing is actually verified.

**Verified**: Shorthand on a profile for a yaya who holds both the **Valid ID** and **NBI Clearance** badges.

**Area** (`CebuArea`): The Cebu neighborhood or city a yaya is based in (e.g. Lahug, Mandaue). v1 uses areas instead of GPS distance.

**Favorite**: A yaya the parent saved with the ♥ button, so they can find them again in the Favorites filter.
