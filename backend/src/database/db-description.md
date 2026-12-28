For planning the layout of the SQL db.

Flow:
1) Create entity tables
2) Populate non-mod tables 
3) Import NUSMods api
4) Populate Mods with NUSMods data 
5) Populate relational tables
(do migrations if new constraints are needed (update Table - add Column))

Entities:
    Mods - fetch all the mod data from NUSMods api
        code (eg: CS1231S) 
        name (eg: Discrete Structures)
        credits (eg: 4)
        Primary Key (code)
    Faculties
        code (eg: SOC)
        name (eg: School of Computing)
        Primary Key (code)
    Majors
        code (eg: BZA)
        name (eg: Business Analytics) 
        faculty (references Faculties.code)
        Primary Key (code)
    Residence
        id (eg: RVRC)
        name (eg: Ridge View Residential College)
        Primary Key (id)
    
    Pillars
        code (eg: GEC)
        name (eg: Cultures & Connections)
        Primary Key (code)
    Faculty_Requirements
        faculty (references Faculties.code)
        requirement_type (eg: comp_ethics / inter_disc / cross_disc)
        requirement_id (eg: soc_id / soc_foundation)
        mod_count (eg: 2)
        Primary Key (requirement_id)
    Major_Requirements
        major (references Majors.code)
        requirement_type 
        requirement_id
        mod_count
        Primary Key (requirement_id)
    Major_Options
        major
        option_type
        option_id
        Primary Key (option_id)
    RC_Requirements
        RC (references Residence.id)
        requirement_type (eg: making connections HSS)
        requirement_id (eg: NUSC_HSS)
        Primary Key (requirement_id)

Relations:
    Faculty_Requirements_Mods
        mod (references Mod.code)
        requirement (references Faculty_Requirements.requirement_id)
        Primary Key (mod, requirement)
    Fauclty_Requirements_RC_Mods
        mod (references Mod.code)
        fac_req (references Faculty_Requirements.requirement_id)
        rc (references Residences.code)
        Primary Key (mod, fac_rq, rc)

    Major_Requirements_Mods
        mod (references Mod.code)
        maj_req (references Major_Requirements.requirement_id)
        Primary Key (mod, major_req)

    Major_Options_Mods
        mod (references Mod.code)
        maj_option (references Major_Options.option_id)
        Primary Key (mod, maj_option)

    RC_Requirements_Count
        RC_req (references RC_Requirements.requirement_id)
        faculty (references Faculties.code)
        mod_count (eg: 2)
        Primary Key (RC_req, faculty)
    RC_Requirements_Mods
        mod (references Mod.code)
        requirement (references RC_Requirements.requirement_id)
        Primary Key (mod, requirement)

    GE_Pillar_Mods
        mod (references Mod.code)
        pillar (references Pillars.code)
        Primary Key (mod, pillar)
    RC_Pillar_Mods - replaces pillar in GE_Pillar_Mods accordingly
        mod (references Mod.code)
        residence (references Residence.id)
        pillar (references Pillars.code)
        Primary Key (mod, residence, pillar)
    Major_Pillar_Mods - replaces pillar in GE_Pillar_Mods / RC_Pillar_Mods accordingly
        mod (references Mod.code) - eg: CS1101S
        pillar (references Pillars.code) - eg: GEI
        major (references Majors.code) - eg: CS
        Primary Key (mod, pillar, major)
    
    
Pillar priority check: Major_Pillar_Requirements > RC_Pillar_Requirements > GE_Pillar_Requirements


Requirements:

Some majors are also minors, with different set of module requirements to be fulfilled
Not every minor is a major, and vice versa

Every mod belongs to a particular subject, indicated by the course code prefix (eg: CS1101S is a Computer Science course)
    Subjects: CS, IS, BT 

Some mods are foundation mods for certain majors
    mod -foundation- major

Every major belongs to a faculty (eg: BZA is in School of Computing)

CS major has focus areas
    Algorithms & Theory, Artificial Intelligence, Computer Graphics and Games, Computer Security, Database Systems, Human-Computer Interaction, Multimedia Information Retrieval, Networking and Distributed Systems, Parallel Computing, Programming Languages, Software Engineering
Each focus area has primary mods and elective mods. 3 primary mods (atleast 1 >=4000) are required

Some mods are GE pillar requirements, can be identified by course code prefix
Different majors can fulfill certain pillars with specific mods (eg: CS1101S for CS majors vs CS1010E)
    6 pillars: Data Literacy (GEA), Digital Literacy (GEI), Critique and Expression (GEX), Cultures & Connections (GEC), Singapore Studies (GESS), Communities and Engagement (GEN)

Some major requirements are also pillar requirements (eg CS2030S fulfills CS foundation & GEI)

Some mods are tied to residence, indicated in the code prefix (eg: NGN/NSW/NTW for NUSC, RVC for RVRC)
    mod -rcMod- Residence
    NUSC: NTW, NSW, NGN, NSS, NST, NHS, NHT, NEX, NPS, NEP
    RVRC: RVC
Some RC mods can fulfill GE pillar requirements / major specific requirements
    NHS2107 can only fulfill either GEC pillar or SOC ID requirement. Fulfilling either simultaneously fulfills the NUSC HSS requirement
Different RCs have their own set of required mods to be completed
    NUSC: GEA, NTW, NSW, NGN, NSS, 2 NSTs, 2 NHSs, 2 more

Some mods have prerequisites. NUSMods API has a prerequisite tree for reference

NUSC requirements are slightly different depending on major 


Setup for querying, to support the frontend:

Mod data will be drawn from Mods table, depending on the requirement header (check if exists in relation table)
Number of mods to satisfy an rc requirement, from RC_Requirements_Count.count