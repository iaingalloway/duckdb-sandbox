SELECT
    c.family,
    c.subcategory,
    COUNT(*) FILTER (WHERE p.status = 'approved') AS approved,
    COUNT(*) AS total,
    ROUND(100.0 * COUNT(*) FILTER (WHERE p.compliance.rohs = true) / COUNT(*), 1) AS rohs_pct,
    ROUND(100.0 * COUNT(*) FILTER (WHERE p.compliance.reach = true) / COUNT(*), 1) AS reach_pct
FROM parts p
JOIN categories c ON p.category_id = c.id
GROUP BY c.family, c.subcategory
ORDER BY c.family, c.subcategory;
