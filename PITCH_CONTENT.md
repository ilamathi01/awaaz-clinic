# Awaaz Clinic
## Voice-first clinic appointment booking

### The problem
Booking a clinic appointment can be difficult for elderly people, people with limited digital literacy, and people who are more comfortable speaking a regional language than navigating English-heavy apps. They may rely on family members or visit clinics just to ask about availability.

### The solution
Awaaz Clinic lets users speak a request in a familiar language, find a doctor near a locality, hear available appointment times, choose a slot, and confirm. The prototype supports English, Tamil, and Hindi interface text, a voice input path where supported, and a text fallback.

### Who it is for and potential reach
Initial users: elderly people and low-digital-literacy patients in Chennai and nearby towns. A proposed first pilot is 10 clinics and approximately 1,000 patients over three months. This is a pilot target, not validated market research. The service can expand through clinic partners and local community organizations.

### What the prototype depends on
- Browser SpeechRecognition / Web Speech API for speech input where available; browser/device language support varies.
- Browser SpeechSynthesis for spoken responses where available.
- Local sample data for doctors and time slots.
- No paid AI model or secret API key is required for the prototype.

### Cost and fallback
Speech APIs may be unavailable, inaccurate, or have changing costs if replaced with hosted speech services. The current prototype uses browser capabilities and does not depend on a paid provider. If speech input fails, the user can type. A production version should compare provider pricing, latency, Tamil/Hindi accent performance, privacy terms, and availability before selecting a vendor. Clinic availability must be synchronized with real clinic systems before real bookings.

### Launch plan
1. Interview 15–20 patients and clinic staff to validate booking pain points and language preferences.
2. Pilot with 10 clinics in one Chennai locality.
3. Train clinic reception staff and distribute a simple phone/QR entry point.
4. Measure successful bookings, completion time, repeated use, and user satisfaction.
5. Improve accent handling and accessibility before expanding to nearby areas.

### Success measures
Pilot targets: at least 80% booking-flow completion, average completion under three minutes, and at least 85% positive user feedback. Track failed recognition and manual fallback usage separately.

### Main risk
Speech recognition can mishear accents, names, dates, or times. The product must repeat the appointment details and obtain explicit confirmation. The demo uses sample data and does not create real appointments or provide medical advice.
