# Asset audit — 25 October 2026

Updated 23 December 2026: some projects and certificates were removed from the site, leaving 18 certificates.

Baseline: npm install (0 vulnerabilities), npm run build, and npm run lint passed.
All 19 PDFs (resume + 18 certificates) render correctly. The CareerLink and QuizMaster screenshots
and the portrait decode correctly. PDFs were text-extracted and visually inspected;
many are image scans, so the readable visual text is the source of metadata.

## Content discrepancies and missing fields
- CareerLink: resume says connecting 500+ students; original site says designed to connect 500+. Original site wording retained.
- QuizMaster: resume says supporting 100+ concurrent users; original site says built to support 100+. Original site wording retained.
- TECHFUSION: the site and certificate cards follow the PDFs: second place in Micro Project Competition, participation in Poster Presentation.
- SND Project Competition 2024 runner-up is listed in the resume, but no corresponding 2024 certificate was supplied. No new certificate invented.
- JavaScript appears in the existing site but not the resume's programming language list. Retained existing skill. React powers this portfolio; no invented proficiency rating.
- IIT Madras advanced ML/Data Science certificate is supplied but absent from resume's milestone list. Both degree names and expected graduation years match the resume.
- “SDE Intern Certificate” is HackerRank's Software Engineer Intern role certification, not a job or internship record.
- No printed dates on either IITM advanced certificate or the four Paradox certificates (LLM, Chart Deconstruction, Testing Big Data, RopeWalker). Date fields omitted, rather than inferred from event name.
- Technofest has blank event/position fields. General symposium title and printed event date used; no rank claimed.

## Asset inventory
- public/profile.jpg: 1192 × 2120; optimized profile.webp generated.
- public/projects/careerlink.png: 1917 × 907.
- public/projects/quizmaster.png: 1919 × 911.
- public/projects/labready*.jpg: five LabReady screenshots with sample data (1280 px wide; phone screenshot 488 × 1055).
- public/resume.pdf: one page; unchanged.
- 18 one-page certificates; originals unchanged apart from filenames.
- WebP certificate previews generated, with sideways event scans rotated in previews only.

## Certificate renames
The folder was already public/certs, so no directory move was necessary.
Untracked originals were staged then renamed with git mv.

| Original | New filename |
| --- | --- |
| Advance Certificate ML&DS.pdf | advance-certificate-ml-ds.pdf |
| Advance Certificate P&AD.pdf | advance-certificate-p-ad.pdf |
| Build Your Own LLM Certificate.pdf | build-your-own-llm-certificate.pdf |
| Chart Deconstruction Certificate.pdf | chart-deconstruction-certificate.pdf |
| Foundation Certificate.pdf | foundation-certificate.pdf |
| Intro to Cloud Computing Certificate.pdf | intro-to-cloud-computing-certificate.pdf |
| Java Basic Certificate.pdf | java-basic-certificate.pdf |
| Ropewalker Digital Certificate.pdf | ropewalker-digital-certificate.pdf |
| SDE Intern Certificate.pdf | sde-intern-certificate.pdf |
| Spark 2025 Certificate.pdf | spark-2025-certificate.pdf |
| SQL Advanced Certificate.pdf | sql-advanced-certificate.pdf |
| SQL Basic Certificate.pdf | sql-basic-certificate.pdf |
| SQL Intermediate Certificate.pdf | sql-intermediate-certificate.pdf |
| Sunhacks Certificate.pdf | sunhacks-certificate.pdf |
| Techfusion 2025 Certificate 1.pdf | techfusion-2025-certificate-1.pdf |
| Techfusion 2025 Certificate 2.pdf | techfusion-2025-certificate-2.pdf |
| Technofest 2026 Certificate.pdf | technofest-2026-certificate.pdf |
| Testing Big Data And Applications Certificate.pdf | testing-big-data-and-applications-certificate.pdf |
