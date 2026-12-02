/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Web3Forms access key for the contact form. */
  readonly VITE_FORM_KEY?: string
  /** Where enquiries are delivered (FormSubmit). Defaults to PROFILE.email. */
  readonly VITE_FORM_EMAIL?: string
  /** Calendly booking link for the "Book a 15-min call" button. */
  readonly VITE_CALENDLY_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
