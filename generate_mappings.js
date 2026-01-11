import fs from 'fs';

const data = JSON.parse(fs.readFileSync('./public/models/RangeRover/scene.gltf', 'utf8'));
const names = new Set();
// Helper to extract unique names
const addName = (n) => {
    if (!n) return;
    names.add(n);
}

if (data.nodes) data.nodes.forEach(node => addName(node.name));
if (data.meshes) data.meshes.forEach(mesh => addName(mesh.name));

const mappings = {};

const formatName = (original) => {
    // Manual Overrides for specific tricky parts
    if (original.includes('body_body')) return 'Car Body';
    if (original.includes('cockpit_hooda')) return 'Hood';
    if (original.includes('bumperFa')) return 'Front Bumper';
    if (original.includes('body_frame')) return 'Chassis Frame';
    if (original.includes('glassF')) return 'Front Windshield';
    if (original.includes('glassLF')) return 'Front Left Glass';
    if (original.includes('interior_leather')) return 'Inventory Leather';
    if (original.includes('plastic2')) return 'Exterior Plastic';
    if (original.includes('Wheel0032')) return 'Rear Right Tire';
    if (original.includes('Wheel0033')) return 'Front Left Tire';
    if (original.includes('Wheel0034')) return 'Front Right Tire';

    const lower = original.toLowerCase();

    // ... (existing heuristics)
    if (lower.includes('bumper')) return lower.includes('rear') ? 'Rear Bumper' : 'Front Bumper';
    if (lower.includes('tire')) return 'Tire';
    if (lower.includes('hood') || lower.includes('bonnet')) return 'Hood';
    if (lower.includes('door')) return 'Door';
    if (lower.includes('glass')) return 'Glass';
    if (lower.includes('window')) return 'Window';
    if (lower.includes('wheel')) return 'Wheel';
    if (lower.includes('rim')) return 'Rim';
    if (lower.includes('leather')) return 'Leather Interior';
    if (lower.includes('plastic')) return 'Plastic Trim';
    if (lower.includes('steering')) return 'Steering Wheel';
    if (lower.includes('trunk') || lower.includes('boot')) return 'Trunk';
    if (lower.includes('roof')) return 'Roof';
    if (lower.includes('mirror')) return 'Mirror';
    if (lower.includes('seat')) return 'Seat';
    if (lower.includes('light') || lower.includes('lamp')) return 'Light';
    if (lower.includes('grille')) return 'Grille';
    if (lower.includes('fender')) return 'Fender';
    if (lower.includes('caliper')) return 'Brake Caliper';
    if (lower.includes('rotor') || lower.includes('disc')) return 'Brake Rotor';
    if (lower.includes('license')) return 'License Plate';
    if (lower.includes('dashboard') || lower.includes('dash')) return 'Dashboard Interior';
    if (lower.includes('exhaust')) return 'Exhaust';
    if (lower.includes('engine')) return 'Engine';
    if (lower.includes('floor')) return 'Floor';
    if (lower.includes('carpet')) return 'Carpet';
    if (lower.includes('logo') || lower.includes('badge')) return 'Logo Badge';

    // Cleanup
    let clean = original.replace(/[:_]/g, ' ').replace(/([A-Z])/g, ' $1').trim();
    clean = clean.replace(/lr rangerover 08/gi, '');
    clean = clean.replace(/lod0/gi, '');
    clean = clean.replace(/cockpit/gi, '');
    clean = clean.replace(/\d+vertices\d+faces/gi, ''); // Remove vertex counts
    clean = clean.replace(/CarPaint/gi, '');
    clean = clean.replace(/EXT/gi, '');
    clean = clean.replace(/INT/gi, '');
    clean = clean.replace(/\s+/g, ' ').trim();
    return clean || 'Unknown Part';
}

[...names].forEach(name => {
    const humanName = formatName(name);
    mappings[name] = humanName;

    // Also add version without colons, as Three.js might sanitize them
    const sanitized = name.replace(/:/g, '');
    if (sanitized !== name) {
        mappings[sanitized] = humanName;
    }
});

const fileContent = `// Auto-generated mappings based on heuristics
export const PartNameMapping = ${JSON.stringify(mappings, null, 2)};
`;

console.log(fileContent);
