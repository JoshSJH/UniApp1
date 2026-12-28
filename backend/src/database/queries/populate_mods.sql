INSERT INTO Faculty_Requirements_Mods (mod, fac_req) VALUES ('IS1108', 'soc_ethics') ON CONFLICT (mod, fac_req) DO NOTHING;

INSERT INTO Faculty_Requirements_RC_Mods (mod, fac_req, rc) VALUES ('NHS2053', 'soc_id', 'nusc') ON CONFLICT (mod, fac_req, rc) DO NOTHING;

INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS1231S', 'cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2030S', 'cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2040S', 'cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2100', 'cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2101', 'cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2103T', 'cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2106', 'cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2109S', 'cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS3230', 'cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;

INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('BT2101', 'bza_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('BT2102', 'bza_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2030', 'bza_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2040', 'bza_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS2101', 'bza_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('BT3103', 'bza_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS3103', 'bza_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('BT4103', 'bza_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('BT4101', 'bza_core') ON CONFLICT (mod, maj_req) DO NOTHING;

INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('BT2102', 'bais_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2030', 'bais_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2040', 'bais_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS2101', 'bais_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS2108', 'bais_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS2109', 'bais_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS3103', 'bais_core') ON CONFLICT (mod, maj_req) DO NOTHING;
-- include industry experience mod
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CP4101', 'bais_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS4108', 'bais_core') ON CONFLICT (mod, maj_req) DO NOTHING;

INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2030S', 'ai_cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2040S', 'ai_cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2101', 'ai_cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2103T', 'ai_cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS3230', 'ai_cs_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;

INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2109S', 'ai_ai_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS3263', 'ai_ai_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS3264', 'ai_ai_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS3268', 'ai_ai_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS4243', 'ai_ai_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS4248', 'ai_ai_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;

INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('BT2102', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2102', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2030', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2040', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS2101', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS2102', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS2103', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS3103', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS3106', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
-- include industry experience mod
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CP4101', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS4103', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS4108', 'info_sys_core') ON CONFLICT (mod, maj_req) DO NOTHING;

INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS1231S', 'info_sec_comp_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2030', 'info_sec_comp_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2040C', 'info_sec_comp_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2100', 'info_sec_comp_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2101', 'info_sec_comp_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2103T', 'info_sec_comp_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2105', 'info_sec_comp_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;
INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2106', 'info_sec_comp_foundation') ON CONFLICT (mod, maj_req) DO NOTHING;

-- INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS2107', 'info_sec_isec') ON CONFLICT (mod, maj_req) DO NOTHING;
-- INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS3235', 'info_sec_isec') ON CONFLICT (mod, maj_req) DO NOTHING;
-- INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IFS4205', 'info_sec_isec') ON CONFLICT (mod, maj_req) DO NOTHING;
-- INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS4238', 'info_sec_isec') ON CONFLICT (mod, maj_req) DO NOTHING;
-- INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IFS4103', 'info_sec_isec') ON CONFLICT (mod, maj_req) DO NOTHING;
-- INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS4105', 'info_sec_isec') ON CONFLICT (mod, maj_req) DO NOTHING;
-- INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('IS4231', 'info_sec_isec') ON CONFLICT (mod, maj_req) DO NOTHING;
-- INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS4230', 'info_sec_isec') ON CONFLICT (mod, maj_req) DO NOTHING;
-- INSERT INTO Major_Requirements_Mods (mod, maj_req) VALUES ('CS4236', 'info_sec_isec') ON CONFLICT (mod, maj_req) DO NOTHING;
-- ...

INSERT INTO Major_Options_Mods (mod, maj_option) VALUES ('CS3233', 'cs_algo_elective') ON CONFLICT (mod, maj_option) DO NOTHING;

INSERT INTO RC_Requirements_Count (rc_req, faculty, mc_count) VALUES ('nusc_hss', 'soc', 8) ON CONFLICT (rc_req, faculty) DO NOTHING;

INSERT INTO RC_Requirements_Mods (mod, requirement) VALUES ('NHS2048', 'nusc_hss') ON CONFLICT (mod, requirement) DO NOTHING;

INSERT INTO GE_Pillar_Mods (mod, pillar) VALUES ('GEA1000', 'GEA') ON CONFLICT (mod, pillar) DO NOTHING;

INSERT INTO RC_Pillar_Mods (mod, residence, pillar) VALUES ('GEA1000N', 'nusc', 'GEA') ON CONFLICT (mod, residence, pillar) DO NOTHING;

INSERT INTO Major_Pillar_Mods (mod, major, pillar) VALUES ('CS1101S', 'cs', 'GEI') ON CONFLICT (mod, major, pillar) DO NOTHING;