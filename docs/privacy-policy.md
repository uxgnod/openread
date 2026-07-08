# OpenRead Privacy Policy

Last updated: 2026-07-03

OpenRead is an open-source browser extension for bilingual web reading. Its single purpose is to translate user-requested web page fragments, selected text, and text input through a user-configured OpenAI-compatible provider.

## Data OpenRead Handles

OpenRead may handle these types of data when you use the extension:

- Provider configuration: provider name, Base URL, API key, and model.
- Translation preferences: target language, interface language, prompt templates, display settings, and progress position.
- Site Rules: page-region rules you create to decide which parts of a page should be translated.
- Translation cache: recent translation results stored locally to avoid repeated provider calls.
- Page content: visible page fragments or selected text when you request page or selection translation.
- Text input content: the current text input or textarea content when triple-space input translation is enabled and triggered.

## How Data Is Stored

OpenRead stores configuration, provider profiles, API keys, Site Rules, and translation cache locally in `chrome.storage.local`.

OpenRead does not operate an OpenRead account system, subscription service, analytics service, or translation server for this extension.

## How Data Is Transmitted

When you request translation, OpenRead sends the selected text, sanitized page fragment, or triggered input text directly to the OpenAI-compatible provider endpoint you configured. The request includes your configured model, prompts, target language, and API key authorization header.

OpenRead does not send translation content to an OpenRead-operated server. You should review the privacy policy and data handling terms of the provider you choose.

## How Data Is Used

OpenRead uses handled data only to provide user-requested translation and related extension behavior:

- translating pages, selections, and input text
- rendering translated content in the current page
- saving local settings and Site Rules
- caching local translation results
- testing whether a configured provider responds correctly

OpenRead does not sell user data, use user data for advertising, or use user data for unrelated profiling.

## Data Sharing

OpenRead transfers translation content only to the provider endpoint configured by the user, and only when translation is requested. The developer does not receive translation content through an OpenRead server.

OpenRead does not share user data with advertising networks or analytics providers.

## Human Access

The OpenRead developer does not receive translation content through this extension and does not provide human review of user translation data. If you file a support issue and voluntarily include logs, screenshots, page content, or provider responses, that information will be handled as part of the support request you created.

## User Controls

You can:

- edit or remove provider profiles in the options page
- disable triple-space input translation in the options page
- edit prompts and target language settings
- remove the extension to delete extension-local storage managed by Chrome
- clear extension storage from Chrome's extension or site-data controls

## Limited Use Disclosure

OpenRead's use of data is limited to its disclosed single purpose: user-requested translation for bilingual reading and writing. OpenRead only handles data that is necessary for that purpose and does not use or transfer user data for advertising, unrelated analytics, or unrelated product purposes.

## Contact

For questions or requests, open an issue at:

https://github.com/uxgnod/openread/issues
