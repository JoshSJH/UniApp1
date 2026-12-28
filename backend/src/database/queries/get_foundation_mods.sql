SELECT DISTINCT
    m.code,
    m.name,
    m.credits
FROM mods AS m
JOIN Major_Requirements_Mods AS mrm
    ON mrm.mod = m.code
JOIN Major_Requirements AS mr
    ON mr.requirement_id = mrm.maj_req
WHERE mr.major = $1
  AND LOWER(mr.requirement_type) IN (
    'foundation',
    'core',
    'computing foundation',
    'ai foundation',
    'is computing foundation'
  )
ORDER BY m.code;