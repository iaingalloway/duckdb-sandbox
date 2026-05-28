CREATE OR REPLACE VIEW manufacturers AS
SELECT *
FROM read_yaml('data/manufacturers/*.yaml');
