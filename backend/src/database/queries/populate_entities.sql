INSERT INTO Faculties (code, name) VALUES ('soc', 'School of Computing') ON CONFLICT (code) DO NOTHING;

INSERT INTO Majors (code, name, faculty) VALUES ('cs', 'Computer Science', 'soc') ON CONFLICT (code) DO NOTHING;
INSERT INTO Majors (code, name, faculty) VALUES ('bza', 'Business Analytics', 'soc') ON CONFLICT (code) DO NOTHING;
INSERT INTO Majors (code, name, faculty) VALUES ('bais', 'Business Artificial Intelligence Systems', 'soc') ON CONFLICT (code) DO NOTHING;
INSERT INTO Majors (code, name, faculty) VALUES ('ai', 'Artificial Intelligence', 'soc') ON CONFLICT (code) DO NOTHING;
INSERT INTO Majors (code, name, faculty) VALUES ('info_sys', 'Information Systems', 'soc') ON CONFLICT (code) DO NOTHING;
INSERT INTO Majors (code, name, faculty) VALUES ('info_sec', 'Information Security', 'soc') ON CONFLICT (code) DO NOTHING;
-- https://www.comp.nus.edu.sg/cug/

INSERT INTO Residence (code, name) VALUES ('nusc', 'NUS College') ON CONFLICT (code) DO NOTHING;

INSERT INTO Pillars (code, name) VALUES ('GEA', 'Data Literacy') ON CONFLICT (code) DO NOTHING;
INSERT INTO Pillars (code, name) VALUES ('GEI', 'Digital Literacy') ON CONFLICT (code) DO NOTHING;
INSERT INTO Pillars (code, name) VALUES ('GEX', 'Critique and Expression') ON CONFLICT (code) DO NOTHING;
INSERT INTO Pillars (code, name) VALUES ('GEC', 'Cultures and Connections') ON CONFLICT (code) DO NOTHING;
INSERT INTO Pillars (code, name) VALUES ('GESS', 'Singapore Studies') ON CONFLICT (code) DO NOTHING;
INSERT INTO Pillars (code, name) VALUES ('GEN', 'Communities and Engagement') ON CONFLICT (code) DO NOTHING;