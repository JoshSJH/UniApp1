INSERT INTO Faculty_Requirements (requirement_id, faculty, requirement_type, mc_count) VALUES ('soc_ethics', 'soc', 'Computing Ethics', 4) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Faculty_Requirements (requirement_id, faculty, requirement_type, mc_count) VALUES ('soc_id', 'soc', 'Interdisciplinary', 8) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Faculty_Requirements (requirement_id, faculty, requirement_type, mc_count) VALUES ('soc_xd', 'soc', 'Crossdisciplinary', 4) ON CONFLICT (requirement_id) DO NOTHING;

INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_foundation', 'cs', 'Foundation', 36) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_math', 'cs', 'Math', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_algo_primary', 'cs', 'Algorithms and Theory Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_ai_primary', 'cs', 'Artificial Intelligence Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_cgg_primary', 'cs', 'Computer Graphics and Games Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_csec_primary', 'cs', 'Computer Security Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_db_primary', 'cs', 'Database Systems Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_hci_primary', 'cs', 'Human-Computer Interaction Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_mir_primary', 'cs', 'Multimedia Information Retrieval Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_nds_primary', 'cs', 'Networking and Distributed Systems Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_pc_primary', 'cs', 'Parallel Computing Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_pl_primary', 'cs', 'Programming Languages Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('cs_swe_primary', 'cs', 'Software Engineering Spec Primary', 12) ON CONFLICT (requirement_id) DO NOTHING;

INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('bza_core', 'bza', 'Core', 52) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('bza_math', 'bza', 'Math', 12) ON CONFLICT (requirement_id) DO NOTHING;

INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('bais_core', 'bais', 'Core', 52) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('bais_math', 'bais', 'Math', 12) ON CONFLICT (requirement_id) DO NOTHING;

INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('ai_cs_foundation', 'ai', 'Computing Foundation', 20) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('ai_ai_foundation', 'ai', 'AI Foundation', 20) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('ai_math', 'ai', 'Math', 20) ON CONFLICT (requirement_id) DO NOTHING;

INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('info_sys_core', 'info_sys', 'Core', 52) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('info_sys_math', 'info_sys', 'Math', 8) ON CONFLICT (requirement_id) DO NOTHING;

INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('info_sec_comp_foundation', 'info_sec', 'IS Computing Foundation', 32) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('info_sec_isec', 'info_sec', 'IS InfoSec Requirement', 28) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('info_sec_comp', 'info_sec', 'IS Computing Requirement', 12) ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO Major_Requirements (requirement_id, major, requirement_type, mc_count) VALUES ('info_sec_math', 'info_sec', 'Math', 12) ON CONFLICT (requirement_id) DO NOTHING;

INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_algo_elective', 'cs', 'Algorithms and Theory Spec Elective') ON CONFLICT (option_id) DO NOTHING;
INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_ai_elective', 'cs', 'Artificial Intelligence Spec Elective') ON CONFLICT (option_id) DO NOTHING;
INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_cgg_elective', 'cs', 'Computer Graphics and Games Spec Elective') ON CONFLICT (option_id) DO NOTHING;
INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_csec_elective', 'cs', 'Computer Security Spec Elective') ON CONFLICT (option_id) DO NOTHING;
INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_db_elective', 'cs', 'Database Systems Spec Elective') ON CONFLICT (option_id) DO NOTHING;
INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_hci_elective', 'cs', 'Human-Computer Interaction Spec Elective') ON CONFLICT (option_id) DO NOTHING;
INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_mir_elective', 'cs', 'Multimedia Information Retrieval Spec Elective') ON CONFLICT (option_id) DO NOTHING;
INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_nds_elective', 'cs', 'Networking and Distributed Systems Spec Elective') ON CONFLICT (option_id) DO NOTHING;
INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_pc_elective', 'cs', 'Parallel Computing Spec Elective') ON CONFLICT (option_id) DO NOTHING;
INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_pl_elective', 'cs', 'Programming Languages Spec Elective') ON CONFLICT (option_id) DO NOTHING;
INSERT INTO Major_Options (option_id, major, option_type) VALUES ('cs_swe_elective', 'cs', 'Software Engineering Spec Elective') ON CONFLICT (option_id) DO NOTHING;

INSERT INTO RC_Requirements (requirement_id, residence, requirement_type) VALUES ('nusc_hss', 'nusc', 'Making Connections HSS') ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO RC_Requirements (requirement_id, residence, requirement_type) VALUES ('nusc_st', 'nusc', 'Making Connections ST') ON CONFLICT (requirement_id) DO NOTHING;
INSERT INTO RC_Requirements (requirement_id, residence, requirement_type) VALUES ('nusc_other', 'nusc', 'Making Connections Other') ON CONFLICT (requirement_id) DO NOTHING;