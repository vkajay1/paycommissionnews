# Project architecture

- Keep MGID markup and navigation reload behavior in one shared ad component; root layout owns global placements, homepage components own section/mobile slots, and ArticleMgidAds owns paragraph/FAQ slots so manual and shared article pages receive consistent placements without duplicate injection.
- Load the MGID site script once through the root head configuration so all page placements share the provider loader.
- Keep AdSense initialization in AdsenseUnit and its single loader in the root head; SectionAds owns post-hydration section boundaries and the root owns sidebar units, avoiding duplicated ads and requests for hidden or distant placements.
- Enforce public comment moderation and submission validation in the database INSERT policy; client form checks alone cannot prevent approval bypass or replies to hidden/unrelated comments.