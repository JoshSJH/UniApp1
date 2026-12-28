# UniApp1
Started creation with CodeSandbox

To run index.html, ensure you have the latest version of npm installed.

Ensure you have a database named 'nusmods' in a local PostgreSQL server, on port 5432. 
Then run `npm run dev` in both the root and the backend.

# Updates
28/12/2026
Added import-nusmods.ts and a folder of sql queries to backend/src/database
Project now connects to a PostgreSQL server on port 5432 (ensure you have an sql database named 'nusmods' on your local server)

20/12/2026:
Migrated system from react-scripts to vite
System now supports updated typescript version (5.9.3)

19/12/2026:
Setup backend directory, including API system with express.js routing
A placeholder modlist (foundation mods only) is being used for the API, just to test out how the API functions
API displays foundation mods according to major selection, at the bottom of the page

12/12/2026:
Reorganised file structure

10/12/26:
Shifted all js files over to ts/tsx files

9/12/26: 
Implemented drag-and-drop feature to the mods
Fixed 1 undeclared variable in socMods: socCoursesList (bza selection)


# To be implemented/fixed
Program only works for CS, BZA and BAIS majors

No option for minor / 2nd major / 2nd degree

Modular Credits (MCs) are currently all calculated to 4 per mod. Need to account that some mods are 6 / 8 / 12 MCs

NEP is currently 1 selectable mod. 
    The idea is when NEP is added to any sem box, automatically spread NEP across Y1S2 to Y3S1, as 2MCs each

Cultures and Connections pillar for NUSC+CS is using all NHS mods, when only a select few NHS mods can be used to fulfil the pillar

NUSC requirements are not included (eg NGN is missing)
    Same for other RCs' requirements

The same mod can be added multiple times

Need to add feature of a mod being removed from selection after it has been dragged into the sem box

CS2103T and CS2101 can be put into the same mod

CS2030S is found in Digital Literacy and Foundation Mods, as separate entities

Mods in the sem boxes cannot be re-ordered around

Need to manually scroll up after selecting a mod
    Can consider collapsing sections

Need to add in other options for Unrestricted Electives (basically update the entire mod database)