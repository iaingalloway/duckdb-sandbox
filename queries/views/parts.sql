CREATE OR REPLACE VIEW parts AS
SELECT *
FROM read_yaml('data/parts/*.md');
