# MenteeConnect Studio

Use npm ci, npm start, npm test -- --watchAll=false --runInBand and npm run build. Set REACT_APP_API_URL to the backend origin without /api. The default is http://localhost:8080. REACT_APP_SIGNAL_URL can override the derived WebSocket URL ending in /api/signal.

Deploy alongside the matching backend. Camera and microphone access require HTTPS or localhost. For networks that block peer connections, configure REACT_APP_TURN_URL, REACT_APP_TURN_USERNAME and REACT_APP_TURN_CREDENTIAL. Browser configuration is public. Only use scoped expiring relay credentials and never put a Gemini key in this project.

Use separate browser profiles for different accounts. Messages includes a meeting button for assigned mentor/student pairs. Mentor group calls connect each student to the mentor. Use My work for student tasks, attendance and announcements. The study page offers Ask my mentor and matching to students, a library to mentors and transcript drafts to admins. Files are plain text or Markdown. Questions are answered independently and the on-screen history clears when leaving the tool.
