CREATE OR REPLACE VIEW categories AS
SELECT *
FROM read_yaml('data/categories/*.yaml');
