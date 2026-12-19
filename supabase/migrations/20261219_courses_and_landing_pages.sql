-- Extend the existing JSONB CMS payload without replacing published content.
-- Safe to run once after the earlier studio-admin migration.
update public.studio_content
set data = jsonb_set(
  jsonb_set(
    coalesce(data, '{}'::jsonb),
    '{courses}',
    coalesce(data->'courses', '[
      {"id":"course-integrated","slug":"integrated-music-production","title":"Integrated Production","duration":"3 Months","price":25000,"description":"The complete pipeline. Go from zero to creating industry-standard tracks ready for Spotify.","features":["Music Theory Basics","DAW Mastery (FL/Ableton)","Arrangement & Structuring","Vocal Recording Techniques"],"active":true,"popular":true},
      {"id":"course-ai","slug":"ai-music-production","title":"AI Music Production","duration":"1 Month","price":10000,"description":"Learn generative AI workflows for vocal transformation, sampling, stems and creative production.","features":["Prompt Engineering for Audio","AI-assisted workflows","Generative loops","Editing and stem workflows"],"active":true,"popular":false},
      {"id":"course-mix-master","slug":"advanced-mix-master","title":"Advanced Mix & Master","duration":"2 Months","price":18000,"description":"Develop professional EQ, compression, spatial processing and mastering decisions.","features":["Advanced EQ & Compression","Spatial Processing","Analog Emulation","Mastering Chains"],"active":true,"popular":false}
    ]'::jsonb)
  ),
  '{landingPages}',
  coalesce(data->'landingPages', '[]'::jsonb)
)
where id = 1;

-- Add missing fields for older snapshots while preserving every existing CMS field.
