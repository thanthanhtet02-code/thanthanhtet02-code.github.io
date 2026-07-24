# Future Chatbot Integration

Chatbot UI is intentionally not rendered in this build.

When the feature is enabled later, reuse:

- `src/data/services.ts` for service explanations and comparisons
- `src/data/faqs.ts` for approved answers
- `src/data/trainer.ts` for trainer profile details
- `src/lib/consultation.ts` for booking submission
- `src/config/site.ts` for the `features.chatbotEnabled` flag

The launcher location should be bottom-right, but no disabled or fake chat button
should appear while `chatbotEnabled` is `false`.
