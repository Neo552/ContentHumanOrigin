// Content Types für Creator-Bewerbungen
export const CONTENT_TYPES = [
  { value: 'blogger', labelDE: 'Blogger/Blogger', labelEN: 'Blogger' },
  { value: 'youtuber', labelDE: 'YouTuber/Video Creator', labelEN: 'YouTuber/Video Creator' },
  { value: 'photographer', labelDE: 'Fotograf', labelEN: 'Photographer' },
  { value: 'writer', labelDE: 'Autor/Schriftsteller', labelEN: 'Author/Writer' },
  { value: 'journalist', labelDE: 'Journalist', labelEN: 'Journalist' },
  { value: 'musician', labelDE: 'Musiker/Musik-Produzent', labelEN: 'Musician/Music Producer' },
  { value: 'podcaster', labelDE: 'Podcaster', labelEN: 'Podcaster' },
  { value: 'designer', labelDE: 'Designer (Grafik/UI/UX)', labelEN: 'Designer (Graphic/UI/UX)' },
  { value: 'illustrator', labelDE: 'Illustrator', labelEN: 'Illustrator' },
  { value: 'artist', labelDE: 'Künstler (Digital/Traditional)', labelEN: 'Artist (Digital/Traditional)' },
  { value: 'streamer', labelDE: 'Streamer (Twitch/etc.)', labelEN: 'Streamer (Twitch/etc.)' },
  { value: 'tiktok', labelDE: 'TikTok Creator', labelEN: 'TikTok Creator' },
  { value: 'instagram', labelDE: 'Instagram Creator/Influencer', labelEN: 'Instagram Creator/Influencer' },
  { value: 'course_creator', labelDE: 'Kurs-Ersteller/Educator', labelEN: 'Course Creator/Educator' },
  { value: 'filmmaker', labelDE: 'Filmemacher', labelEN: 'Filmmaker' },
  { value: 'animator', labelDE: 'Animator', labelEN: 'Animator' },
  { value: 'voice_actor', labelDE: 'Sprecher/Voice Actor', labelEN: 'Voice Actor' },
  { value: 'game_developer', labelDE: 'Game Developer', labelEN: 'Game Developer' },
  { value: '3d_artist', labelDE: '3D Artist', labelEN: '3D Artist' },
  { value: 'copywriter', labelDE: 'Texter/Copywriter', labelEN: 'Copywriter' },
  { value: 'other', labelDE: 'Sonstiges', labelEN: 'Other' },
];

// Report Reasons
export const REPORT_REASONS = [
  {
    value: 'fully_ai_generated',
    labelDE: 'Vollständig KI-generiert',
    labelEN: 'Fully AI-generated',
    descriptionDE: 'Der Content scheint vollständig von KI erstellt zu sein',
    descriptionEN: 'The content appears to be fully AI-generated',
  },
  {
    value: 'no_transparency',
    labelDE: 'Keine Transparenz über KI-Nutzung',
    labelEN: 'No transparency about AI usage',
    descriptionDE: 'KI wurde verwendet, aber nicht deklariert',
    descriptionEN: 'AI was used but not declared',
  },
  {
    value: 'low_quality',
    labelDE: 'Mindere Qualität / KI-Slob',
    labelEN: 'Low quality / AI slob',
    descriptionDE: 'Massenhaft produzierte, minderwertige KI-Inhalte',
    descriptionEN: 'Mass-produced, low-quality AI content',
  },
  {
    value: 'plagiarism',
    labelDE: 'Plagiat',
    labelEN: 'Plagiarism',
    descriptionDE: 'Content wurde von anderen kopiert',
    descriptionEN: 'Content was copied from others',
  },
  {
    value: 'misleading',
    labelDE: 'Irreführende Angaben',
    labelEN: 'Misleading information',
    descriptionDE: 'Falsche oder irreführende Informationen über Urheberschaft',
    descriptionEN: 'False or misleading information about authorship',
  },
  {
    value: 'other',
    labelDE: 'Sonstiges',
    labelEN: 'Other',
    descriptionDE: 'Anderer Grund (bitte beschreiben)',
    descriptionEN: 'Other reason (please describe)',
  },
];

// Application Status
export const APPLICATION_STATUS = {
  PENDING: 'pending',
  UNDER_REVIEW: 'under_review',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

// Subscription Status
export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'active',
  CANCELLED: 'cancelled',
  PAST_DUE: 'past_due',
  INCOMPLETE: 'incomplete',
};

// Certificate Status
export const CERTIFICATE_STATUS = {
  ACTIVE: 'active',
  SUSPENDED: 'suspended',
  REVOKED: 'revoked',
};

const constants = {
  CONTENT_TYPES,
  REPORT_REASONS,
  APPLICATION_STATUS,
  SUBSCRIPTION_STATUS,
  CERTIFICATE_STATUS,
};

export default constants;
