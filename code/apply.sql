BEGIN;
SET LOCAL ROLE gj_price_writer;
SET LOCAL search_path = pg_catalog,pg_temp;
SET LOCAL timezone='Asia/Seoul';
SET LOCAL lock_timeout='3s';
SET LOCAL statement_timeout='10s';
SELECT pg_advisory_xact_lock(731225);
CREATE TEMP TABLE found ON COMMIT DROP AS
WITH input AS (SELECT :'report'::jsonb AS doc)
SELECT p.id,p.name,p.service_id,p.price_krw AS old_krw,r.announced_krw AS price,
       doc->>'source' AS source,(doc->>'effective_on')::date AS effective,
       (doc->>'checked_on_kst')::date AS checked
FROM input CROSS JOIN LATERAL jsonb_to_recordset(doc->'plans') r(plan text,period text,announced_krw int)
JOIN public.plans p ON p.name=r.plan AND p.period=r.period AND p.channel='all'
WHERE p.service_id=:'service' AND (
 (p.service_id='spotify' AND p.period='month' AND p.name IN ('Premium 개인','Premium 듀오','Premium 학생','베이직'))
 OR (p.service_id='disney' AND (p.name,p.period) IN (('스탠다드','month'),('스탠다드 연간','year'),('프리미엄','month'),('프리미엄 연간','year'))))
FOR UPDATE OF p;
DO $$
BEGIN
 IF (SELECT count(*)<>4 OR count(DISTINCT id)<>4 FROM found)
 OR EXISTS(SELECT 1 FROM found f WHERE checked IS DISTINCT FROM current_date OR old_krw IS NULL OR price IS NULL
   OR price NOT BETWEEN 1000 AND 500000 OR price NOT BETWEEN old_krw*0.70 AND old_krw*1.30
   OR source IS NULL OR (service_id='spotify' AND (source<>'https://www.spotify.com/kr-ko/premium/' OR effective IS NOT NULL))
   OR (service_id='disney' AND (source !~ '^https://www\.disney\.co\.kr/notice/[A-Za-z0-9_-]+/?$'
       OR effective IS NULL OR effective<'2026-11-10' OR EXISTS(SELECT FROM public.catalog_price_history h
          WHERE h.plan_id=f.id AND h.status<>'pending' AND h.effective_on>f.effective))))
 OR (SELECT array_agg(name ORDER BY price,id) NOT IN (ARRAY['Premium 학생','베이직','Premium 개인','Premium 듀오'],ARRAY['스탠다드','프리미엄','스탠다드 연간','프리미엄 연간']) FROM found)
 THEN RAISE EXCEPTION 'catalog validation failed'; END IF;
END $$;
INSERT INTO public.catalog_price_history(plan_id,source,origin,effective_on,old_krw,observed_krw,status)
SELECT id,source,:'origin',effective,old_krw,price,
 CASE WHEN effective>current_date THEN 'pending' WHEN price=old_krw THEN 'unchanged' ELSE 'changed' END FROM found;
UPDATE public.plans p SET price_krw=f.price FROM found f WHERE p.id=f.id AND f.price<>f.old_krw AND (f.effective IS NULL OR f.effective<=current_date);
UPDATE public.services s SET sources=jsonb_build_array(f.source)||s.sources FROM (SELECT DISTINCT source,service_id FROM found WHERE effective IS NULL OR effective<=current_date) f
 WHERE s.id=f.service_id AND NOT s.sources ? f.source;
SELECT 'RESULT='||:'service'||' '||origin||' '||status||' '||count(*) FROM public.catalog_price_history WHERE checked_at=now() GROUP BY origin,status;
COMMIT;
