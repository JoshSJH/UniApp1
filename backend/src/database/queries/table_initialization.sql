CREATE TABLE IF NOT EXISTS Mods (
    code TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    credits INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS Faculties (
    code TEXT PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Majors (
    code TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    faculty TEXT NOT NULL REFERENCES Faculties(code)
);

CREATE TABLE IF NOT EXISTS Residence (
    code TEXT PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Pillars (
    code TEXT PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS Faculty_Requirements (
    requirement_id TEXT PRIMARY KEY,
    faculty TEXT NOT NULL REFERENCES Faculties(code),
    requirement_type TEXT NOT NULL,
    mc_count INTEGER NOT NULL
);
-- (soc_id, SOC, INTEGERerdisciplinary, 2)

CREATE TABLE IF NOT EXISTS Major_Requirements (
    requirement_id TEXT PRIMARY KEY,
    major TEXT NOT NULL REFERENCES Majors(code),
    requirement_type TEXT NOT NULL,
    mc_count INTEGER NOT NULL
);
-- (cs_foundation_no1101S, cs, foundation, 8)
-- (cs_foundation, cs, foundation, 9)
-- (cs_spec_primary, cs, Specialization Primaries, 3)

CREATE TABLE IF NOT EXISTS Major_Options (
    option_id TEXT PRIMARY KEY,
    major TEXT NOT NULL REFERENCES Majors(code),
    option_type TEXT NOT NULL
);
-- (cs_spec_elective, cs, Specialization Electives)
-- (cs_misc_elective, cs, Miscellaneous Electives)

CREATE TABLE IF NOT EXISTS RC_Requirements (
    requirement_id TEXT PRIMARY KEY,
    residence TEXT NOT NULL REFERENCES Residence(code),
    requirement_type TEXT NOT NULL
);

-- Mod relations

CREATE TABLE IF NOT EXISTS Faculty_Requirements_Mods (
    mod TEXT NOT NULL REFERENCES Mods(code),
    fac_req TEXT NOT NULL REFERENCES Faculty_Requirements(requirement_id),
    Primary Key (mod, fac_req)
);

CREATE TABLE IF NOT EXISTS Faculty_Requirements_RC_Mods (
    mod TEXT NOT NULL REFERENCES Mods(code),
    fac_req TEXT NOT NULL REFERENCES Faculty_Requirements(requirement_id),
    rc TEXT NOT NULL REFERENCES Residence(code),
    Primary Key (mod, fac_req, rc)
);
-- (NHS2107, soc_id, nusc)

CREATE TABLE IF NOT EXISTS Major_Requirements_Mods (
    mod TEXT NOT NULL REFERENCES Mods(code),
    maj_req TEXT NOT NULL REFERENCES Major_Requirements(requirement_id),
    Primary Key (mod, maj_req)
);

CREATE TABLE IF NOT EXISTS Major_Options_Mods (
    mod TEXT NOT NULL REFERENCES Mods(code),
    maj_option TEXT NOT NULL REFERENCES Major_Options(option_id),
    Primary Key (mod, maj_option)
);

CREATE TABLE IF NOT EXISTS RC_Requirements_Count (
    rc_req TEXT NOT NULL REFERENCES RC_Requirements(requirement_id),
    faculty TEXT NOT NULL REFERENCES Faculties(code),
    mc_count INTEGER NOT NULL,
    Primary Key (rc_req, faculty)
);

CREATE TABLE IF NOT EXISTS RC_Requirements_Mods (
    mod TEXT NOT NULL REFERENCES Mods(code),
    requirement TEXT NOT NULL REFERENCES RC_Requirements(requirement_id),
    Primary Key (mod, requirement)
);

CREATE TABLE IF NOT EXISTS GE_Pillar_Mods (
    mod TEXT NOT NULL REFERENCES Mods(code),
    pillar TEXT NOT NULL REFERENCES Pillars(code),
    Primary Key (mod, pillar)
);

CREATE TABLE IF NOT EXISTS RC_Pillar_Mods (
    mod TEXT NOT NULL REFERENCES Mods(code),
    residence TEXT NOT NULL REFERENCES Residence(code),
    pillar TEXT NOT NULL REFERENCES Pillars(code),
    Primary Key (mod, residence, pillar)
);

CREATE TABLE IF NOT EXISTS Major_Pillar_Mods (
    mod TEXT NOT NULL REFERENCES Mods(code),
    major TEXT NOT NULL REFERENCES Majors(code),
    pillar TEXT NOT NULL REFERENCES Pillars(code),
    Primary Key (mod, major, pillar)
);

-- Pillar priority check: Major_Pillar_Requirements > RC_Pillar_Requirements > GE_Pillar_Requirements

ALTER TABLE mods
ALTER COLUMN credits TYPE NUMERIC(4,1)
USING credits::NUMERIC;