/* ══════════════════════════════════════════════════════════════════════
   StadiumOS — Premium Console Controller
   Vanila JS Controller Core
   ══════════════════════════════════════════════════════════════════════ */

// ─── Shared App State ───
// ─── Shared App State ───
let appState = {
    activeTab: 'cities',
    notifications: [
        { id: 1, type: 'match', title: 'GOAL! Argentina 1 - 0 France', desc: 'Lionel Messi scores on a penalty kick in the 34th minute!', time: '4m ago', read: false, icon: '⚽' },
        { id: 2, type: 'security', title: 'Gate B4 Congestion Alert', desc: 'Egress bottleneck detected at Portal B4. Exit gates redirection active.', time: '7m ago', read: false, icon: '⚠️' },
        { id: 3, type: 'security', title: 'Weather Advisory: Peak Temperature', desc: 'Temp is 34°C. Spectators advised to stay hydrated. Water checkpoints open.', time: '12m ago', read: false, icon: '🌡️' },
        { id: 4, type: 'transport', title: 'Metro Red Line Acceleration', desc: 'Metro transit spacing reduced to 2-minute intervals for egress.', time: '15m ago', read: true, icon: '🚇' },
        { id: 5, type: 'security', title: 'Medical Station Relocated', desc: 'First Aid checkpoint 3 has moved to Level 1 Corridor 8.', time: '20m ago', read: true, icon: '🚑' }
    ],
    incidents: [
        { id: 1, type: 'Medical', time: '3m ago', desc: 'Heat exhaustion reported in Corridor 12 (near Section 104).', priority: 'high', status: '🚑 EMT Dispatched' },
        { id: 2, type: 'Security', time: '7m ago', desc: 'Ticket mismatch dispute causing blockage at Turnstile B4.', priority: 'moderate', status: '👮 Marshal Responding' }
    ],
    kpi: {
        attendance: 88412,
        maxCapacity: 92000,
        alerts: 2,
        volunteers: 512,
        energy: 85.4
    },
    voiceOutputActive: true,
    a11y: {
        largeText: false,
        highContrast: false,
        wheelchairPaths: false,
        voiceGuidance: false
    },
    sosActive: false,
    sosCountdown: 3,
    sosTimerId: null,
    
    // ─── 16 Official Host Cities & Stadiums (FIFA World Cup 2026) ───
    stadiums: [
        {
            id: 'atlanta',
            name: 'Mercedes-Benz Stadium',
            city: 'Atlanta',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '71,000',
            matches: '8 Matches',
            weather: '26°C, Clear',
            parking: 'Red Lot & Blue Lot (12,000 spaces)',
            metro: 'GWCC/CNN Center MARTA Station',
            hotels: 'Omni CNN Center, Signia by Hilton',
            accessibility: 'Assisted listening, sensory pods, step-free access',
            restaurants: 'Molly B\'s, Gamechanger concessions',
            security: 'High (Level 2)',
            medical: 'Section 102 First Aid Hub',
            emergency: '+1 (404) 223-8000',
            address: '1 AMB Dr NW, Atlanta, GA 30313',
            description: 'Mercedes-Benz Stadium is a world-class sports venue in Atlanta, featuring a signature retractable roof and a halo video board. It represents the pinnacle of modern sustainable engineering.',
            upcomingMatches: [
                { date: 'June 15, 2026', teams: 'Group Stage Match', time: '17:00 EST' },
                { date: 'June 23, 2026', teams: 'Group Stage Match', time: '20:00 EST' },
                { date: 'July 05, 2026', teams: 'Round of 32 Match', time: '18:00 EST' }
            ],
            layoutData: {
                nodes: [
                    { id: 'gate_a', label: 'VIP Gate A', x: 250, y: 25, type: 'entrance' },
                    { id: 'elevator_east', label: 'Elevator East', x: 370, y: 110, type: 'facility' },
                    { id: 'restroom_l2', label: 'Restroom Level 2', x: 400, y: 80, type: 'facility' },
                    { id: 'food_court', label: 'Food Court B', x: 250, y: 80, type: 'facility' }
                ]
            }
        },
        {
            id: 'boston',
            name: 'Gillette Stadium',
            city: 'Boston',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '65,878',
            matches: '7 Matches',
            weather: '22°C, Overcast',
            parking: 'Patriot Place Parking (15,000 spaces)',
            metro: 'Gillette Stadium MBTA Commuter Rail Station',
            hotels: 'Hilton Garden Inn, Renaissance Boston',
            accessibility: 'Sensory spaces, step-free pathways, visual aids',
            restaurants: 'Patriot Place food options, Gillette Concessions',
            security: 'High (Level 2)',
            medical: 'East Gate Medical Hub',
            emergency: '+1 (508) 543-8200',
            address: '1 Patriot Pl, Foxborough, MA 02035',
            description: 'Gillette Stadium is a premier sports venue located in Foxborough, serving as the home stadium for NFL and MLS teams. It features a newly renovated lighthouse monument.',
            upcomingMatches: [
                { date: 'June 16, 2026', teams: 'Group Stage Match', time: '18:00 EST' },
                { date: 'June 26, 2026', teams: 'Group Stage Match', time: '20:00 EST' }
            ],
            layoutData: {
                nodes: [
                    { id: 'gate_b', label: 'Entrance Gate B', x: 250, y: 328, type: 'entrance' },
                    { id: 'stairs_left', label: 'Stairs Section 104', x: 130, y: 240, type: 'facility' },
                    { id: 'restroom_l1', label: 'Restroom Section 104', x: 100, y: 270, type: 'facility' }
                ]
            }
        },
        {
            id: 'dallas',
            name: 'AT&T Stadium',
            city: 'Dallas',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '80,000',
            matches: '9 Matches',
            weather: '32°C, Sunny',
            parking: 'Lot 1 to 15 (20,000 spaces)',
            metro: 'TRE Arlington Stadium Shuttle Link',
            hotels: 'Live! by Loews, Sheraton Arlington',
            accessibility: 'Comprehensive wheelchair access, 10+ passenger elevators',
            restaurants: 'Stadium Club, H-E-B Plaza Food Hub',
            security: 'Maximum (Level 1)',
            medical: 'Sections 105 & 302 Medical Stations',
            emergency: '+1 (817) 892-4000',
            address: '1 AT&T Way, Arlington, TX 76011',
            description: 'AT&T Stadium, also known as "Jerry World," is a massive domed stadium in Arlington. It is famous for its record-breaking HD giant screens and luxury box suites.',
            upcomingMatches: [
                { date: 'June 14, 2026', teams: 'Opening Group Match', time: '16:00 CST' },
                { date: 'June 24, 2026', teams: 'Group Stage Match', time: '19:00 CST' },
                { date: 'July 19, 2026', teams: 'World Cup Semifinal', time: '20:00 CST' }
            ],
            layoutData: {
                nodes: [
                    { id: 'gate_a', label: 'Entrance Gate A', x: 250, y: 25, type: 'entrance' },
                    { id: 'gate_b', label: 'Entrance Gate B', x: 250, y: 328, type: 'entrance' },
                    { id: 'elevator_left', label: 'Elevator West', x: 130, y: 110, type: 'facility' }
                ]
            }
        },
        {
            id: 'houston',
            name: 'NRG Stadium',
            city: 'Houston',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '72,220',
            matches: '7 Matches',
            weather: '30°C, Humid',
            parking: 'NRG Park Lots (18,000 spaces)',
            metro: 'METRORail Stadium Station',
            hotels: 'Wyndham Houston, Holiday Inn Express',
            accessibility: 'Step-free ramps, closed-captioning, sensory kits',
            restaurants: 'Texas BBQ concessions, NRG Plaza Grill',
            security: 'High (Level 2)',
            medical: 'NRG Main Concourse Clinic',
            emergency: '+1 (832) 667-1400',
            address: 'NRG Pkwy, Houston, TX 77054',
            description: 'NRG Stadium features the first retractable fabric roof in NFL history. It provides an energetic and climate-controlled environment tailored for peak tournament play.',
            upcomingMatches: [
                { date: 'June 17, 2026', teams: 'Group Stage Match', time: '18:30 CST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'kansascity',
            name: 'Arrowhead Stadium',
            city: 'Kansas City',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '76,416',
            matches: '6 Matches',
            weather: '28°C, Breezy',
            parking: 'Truman Sports Complex Lots (19,000 spaces)',
            metro: 'RideKC Stadium Express Shuttle Bus',
            hotels: 'Sheraton Kansas City, Westin Crown Center',
            accessibility: 'Ramps, accessible elevators, visual aid guides',
            restaurants: 'KC BBQ pits, Arrowhead Grills',
            security: 'High (Level 2)',
            medical: 'Section 119 First Aid Station',
            emergency: '+1 (816) 920-9300',
            address: '1 Arrowhead Dr, Kansas City, MO 64129',
            description: 'Arrowhead Stadium is officially documented as the loudest open-air stadium in the world. It provides a thrilling football atmosphere with top-tier concessions.',
            upcomingMatches: [
                { date: 'June 19, 2026', teams: 'Group Stage Match', time: '19:00 CST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'losangeles',
            name: 'SoFi Stadium',
            city: 'Los Angeles',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '70,240',
            matches: '8 Matches',
            weather: '24°C, Sunny',
            parking: 'SoFi Park Precinct (11,000 spaces)',
            metro: 'Metro C Line (Hawthorne/Lennox Station + Shuttle)',
            hotels: 'Lum Hotel Inglewood, Ritz-Carlton Marina del Rey',
            accessibility: 'Open captioning, step-free access portals, sensory room',
            restaurants: 'LA Eats concessions, Olvera Street grill',
            security: 'Maximum (Level 1)',
            medical: 'Level 1 Operational Hospital',
            emergency: '+1 (424) 306-8000',
            address: '1001 Stadium Dr, Inglewood, CA 90301',
            description: 'SoFi Stadium is a state-of-the-art indoor-outdoor architectural marvel in Inglewood, featuring an open-sided roof canopy and a double-sided 4K Oculus ring display.',
            upcomingMatches: [
                { date: 'June 12, 2026', teams: 'USA Opening Match', time: '17:00 PST' },
                { date: 'June 25, 2026', teams: 'Group Stage Match', time: '20:00 PST' },
                { date: 'July 10, 2026', teams: 'Quarterfinal Match', time: '18:00 PST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'miami',
            name: 'Hard Rock Stadium',
            city: 'Miami',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '64,767',
            matches: '7 Matches',
            weather: '29°C, Tropical',
            parking: 'Hard Rock Lots (14,000 spaces)',
            metro: 'Tri-Rail Station Express Shuttle',
            hotels: 'Stadium Hotel, Seminole Hard Rock',
            accessibility: 'Sensory rooms, wheelchair accessibility routes, priority queues',
            restaurants: 'Shula\'s Burgers, local Cuban concessions',
            security: 'High (Level 2)',
            medical: 'Clinic Zone West (Section 114)',
            emergency: '+1 (305) 943-8000',
            address: '347 Don Shula Dr, Miami Gardens, FL 33056',
            description: 'Hard Rock Stadium is a multi-purpose facility designed with an open-air canopy to shield spectators from rain while maintaining a high-energy outdoor feel.',
            upcomingMatches: [
                { date: 'June 20, 2026', teams: 'Group Stage Match', time: '20:00 EST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'newyork',
            name: 'MetLife Stadium',
            city: 'New York/New Jersey',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '82,500',
            matches: '8 Matches',
            weather: '27°C, Humid',
            parking: 'Meadowlands Sports Complex Parking (28,000 spaces)',
            metro: 'NJ Transit Meadowlands Rail Station',
            hotels: 'Hilton Meadowlands, Sheraton Lincoln Harbor',
            accessibility: 'Sensory bags, designated step-free gates, auditory loops',
            restaurants: 'MetLife concessions, NY Deli hubs',
            security: 'Maximum (Level 1)',
            medical: 'HQ Medical Center Level 1',
            emergency: '+1 (201) 559-1500',
            address: '1 MetLife Stadium Dr, East Rutherford, NJ 07073',
            description: 'MetLife Stadium is located in East Rutherford, New Jersey. It is one of the largest stadium complexes in the United States, hosting major global sporting events.',
            upcomingMatches: [
                { date: 'June 13, 2026', teams: 'Group Stage Match', time: '15:00 EST' },
                { date: 'July 19, 2026', teams: 'FIFA World Cup Final', time: '19:00 EST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'philadelphia',
            name: 'Lincoln Financial Field',
            city: 'Philadelphia',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '69,796',
            matches: '6 Matches',
            weather: '25°C, Breezy',
            parking: 'Sports Complex Parking Lots (22,000 spaces)',
            metro: 'SEPTA Broad Street Line (NRG Station)',
            hotels: 'Courtyard Philadelphia South, Live! Casino Hotel',
            accessibility: 'Descriptive audio services, elevators, priority paths',
            restaurants: 'Philly Cheesesteak concessions, Campo\'s Grills',
            security: 'High (Level 2)',
            medical: 'Section 109 Medical Hub',
            emergency: '+1 (215) 463-5500',
            address: 'One Lincoln Financial Field Way, Philadelphia, PA 19148',
            description: 'Lincoln Financial Field, also known as "The Linc," is a state-of-the-art open-air stadium featuring extensive solar panels and wind turbine power networks.',
            upcomingMatches: [
                { date: 'June 18, 2026', teams: 'Group Stage Match', time: '18:00 EST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'sanfrancisco',
            name: 'Levi\'s Stadium',
            city: 'San Francisco Bay Area',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '68,500',
            matches: '6 Matches',
            weather: '23°C, Cool',
            parking: 'Red Lot & Yellow Lot (13,000 spaces)',
            metro: 'VTA Light Rail Great America Station',
            hotels: 'Hyatt Regency Santa Clara, Hilton Santa Clara',
            accessibility: 'Open captioning, sensory safety kits, adaptive paths',
            restaurants: 'Bourbon Steak, local organic California griles',
            security: 'High (Level 2)',
            medical: 'North Gate Urgent Medical Station',
            emergency: '+1 (408) 562-4949',
            address: '4900 Marie P DeBartolo Way, Santa Clara, CA 95054',
            description: 'Levi\'s Stadium is located in Santa Clara, California. It was the first professional football stadium in the United States to receive LEED Gold green certification.',
            upcomingMatches: [
                { date: 'June 16, 2026', teams: 'Group Stage Match', time: '17:00 PST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'seattle',
            name: 'Lumen Field',
            city: 'Seattle',
            country: 'USA',
            flag: '🇺🇸',
            capacity: '69,000',
            matches: '6 Matches',
            weather: '19°C, Drizzle',
            parking: 'North Lot & Lumen Field Garage (7,000 spaces)',
            metro: 'Link Light Rail (Stadium & International District Stations)',
            hotels: 'Silver Cloud Hotel, Embassy Suites Pioneer Square',
            accessibility: 'Sensory inclusive spaces, wheelchair assistance desks',
            restaurants: 'Seattle Seafood concessions, Ivar\'s Clam Chowder',
            security: 'High (Level 2)',
            medical: 'Section 104 Command Medical Hub',
            emergency: '+1 (206) 381-7555',
            address: '800 Occidental Ave S, Seattle, WA 98134',
            description: 'Lumen Field, formerly CenturyLink Field, is a stadium situated in Seattle. It features a unique U-shaped design providing panoramic views of the city skyline.',
            upcomingMatches: [
                { date: 'June 15, 2026', teams: 'Group Stage Match', time: '16:00 PST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'toronto',
            name: 'BMO Field',
            city: 'Toronto',
            country: 'Canada',
            flag: '🇨🇦',
            capacity: '45,736',
            matches: '6 Matches',
            weather: '21°C, Clear',
            parking: 'Exhibition Place Parking Lots (6,000 spaces)',
            metro: 'GO Transit Exhibition Station',
            hotels: 'Hotel X Toronto, Drake Hotel',
            accessibility: 'Wheelchair lifts, hearing assistance, priority corridors',
            restaurants: 'Real Sports Grill concessions, local Canadian poutine',
            security: 'High (Level 2)',
            medical: 'Gate 1 Medical Checkpoint',
            emergency: '+1 (416) 815-5982',
            address: '170 Princes\' Blvd, Toronto, ON M6K 3C3',
            description: 'BMO Field is Canada\'s premier soccer-specific stadium, located at Exhibition Place in Toronto. It features an open-air natural grass field with beautiful skyline views.',
            upcomingMatches: [
                { date: 'June 12, 2026', teams: 'Canada Opening Match', time: '19:00 EST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'vancouver',
            name: 'BC Place',
            city: 'Vancouver',
            country: 'Canada',
            flag: '🇨🇦',
            capacity: '54,500',
            matches: '7 Matches',
            weather: '18°C, Rain',
            parking: 'Downtown Parkades (8,000 spaces)',
            metro: 'TransLink SkyTrain (Stadium-Chinatown Station)',
            hotels: 'Georgian Court Hotel, Sandman Signature',
            accessibility: 'Accessibility concierge, wheelchair platforms, hearing loop',
            restaurants: 'Vancouver Street Eats concessions, Salmon Grill',
            security: 'High (Level 2)',
            medical: 'First Aid Clinic Level 2',
            emergency: '+1 (604) 669-2300',
            address: '777 Pacific Blvd, Vancouver, BC V6B 4Y8',
            description: 'BC Place is a premier stadium in Vancouver featuring a state-of-the-art retractable roof and a massive center-hung high-definition scoreboard screen.',
            upcomingMatches: [
                { date: 'June 13, 2026', teams: 'Group Stage Match', time: '17:00 PST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'mexicocity',
            name: 'Estadio Azteca',
            city: 'Mexico City',
            country: 'Mexico',
            flag: '🇲🇽',
            capacity: '87,523',
            matches: '5 Matches',
            weather: '22°C, Cloudy',
            parking: 'Azteca Stadium Lots (10,000 spaces)',
            metro: 'Estadio Azteca Light Rail Station (Tren Ligero)',
            hotels: 'Camino Real Pedregal, Hotel Royal Pedregal',
            accessibility: 'Priority elevators, step-free access gates, visual indicators',
            restaurants: 'Tacos Azteca concessions, Corona Plaza grill',
            security: 'Maximum (Level 1)',
            medical: 'HQ Medical Center Section 1, Corridor 4',
            emergency: '+52 (55) 5487-3100',
            address: 'Calz. de Tlalpan 3465, Santa Ursula Coapa, Coyoacán, 04650 CDMX',
            description: 'Estadio Azteca is the legendary cathedral of Mexican football. Sitting at an altitude of 2,200 meters, it has hosted two World Cup Finals (1970 and 1986).',
            upcomingMatches: [
                { date: 'June 11, 2026', teams: 'Mexico Opening Match', time: '19:00 CST' },
                { date: 'June 24, 2026', teams: 'Group Stage Match', time: '18:00 CST' },
                { date: 'July 04, 2026', teams: 'Round of 32 Match', time: '20:00 CST' }
            ],
            layoutData: {
                nodes: [
                    { id: 'gate_a', label: 'Entrance Gate A', x: 250, y: 25, type: 'entrance', icon: '🚪' },
                    { id: 'gate_b', label: 'Entrance Gate B', x: 250, y: 328, type: 'entrance', icon: '🚪' },
                    { id: 'vip_gate', label: 'VIP Gate West', x: 24, y: 175, type: 'entrance', icon: '⭐' },
                    { id: 'restroom_l1', label: 'Restroom Section 104', x: 100, y: 270, type: 'facility', icon: '🚻' },
                    { id: 'restroom_l2', label: 'Restroom Section 120', x: 400, y: 80, type: 'facility', icon: '🚻' },
                    { id: 'food_court_l1', label: 'Food Court North', x: 250, y: 80, type: 'facility', icon: '🍔' },
                    { id: 'food_court_l2', label: 'Food Court South', x: 250, y: 270, type: 'facility', icon: '🍔' },
                    { id: 'elevator_left', label: 'Elevator West', x: 130, y: 110, type: 'facility', icon: '🛗' },
                    { id: 'elevator_right', label: 'Elevator East', x: 370, y: 110, type: 'facility', icon: '🛗' },
                    { id: 'stairs_left', label: 'Escalator Corridor B', x: 130, y: 240, type: 'facility', icon: '🪜' },
                    { id: 'water_station', label: 'Water Refill Sec 112', x: 75, y: 180, type: 'facility', icon: '💧' },
                    { id: 'family_zone', label: 'Family Zone Section 130', x: 425, y: 180, type: 'facility', icon: '👶' },
                    { id: 'medical_center', label: 'First Aid HQ', x: 130, y: 175, type: 'security', icon: '🚑' },
                    { id: 'security_office', label: 'Security HQ Room 12', x: 370, y: 175, type: 'security', icon: '👮' },
                    { id: 'info_desk', label: 'Information Center Gate B', x: 300, y: 270, type: 'facility', icon: 'ℹ️' },
                    { id: 'prayer_room', label: 'Prayer Room Gate A', x: 200, y: 80, type: 'facility', icon: '🕌' },
                    { id: 'merch_shop', label: 'Official FIFA Store', x: 300, y: 80, type: 'facility', icon: '🛍️' },
                    { id: 'charging_station', label: 'Charging Hub Sec 108', x: 100, y: 80, type: 'facility', icon: '⚡' },
                    { id: 'wheelchair_ramp', label: 'Wheelchair Portal B', x: 200, y: 270, type: 'facility', icon: '♿' },
                    { id: 'emergency_exit', label: 'Emergency Exit Route C', x: 380, y: 270, type: 'security', icon: '🚨' },
                    { id: 'player_tunnel', label: 'Player tunnel central', x: 250, y: 175, type: 'security', icon: '⚽' }
                ]
            }
        },
        {
            id: 'guadalajara',
            name: 'Estadio Akron',
            city: 'Guadalajara',
            country: 'Mexico',
            flag: '🇲🇽',
            capacity: '48,071',
            matches: '4 Matches',
            weather: '27°C, Sunny',
            parking: 'Akron Lots (7,500 spaces)',
            metro: 'Mi Macro Periférico Estadio Akron Bus Rapid Transit',
            hotels: 'Hyatt Regency Andares, Westin Guadalajara',
            accessibility: 'Designated step-free rows, accessibility lift paths',
            restaurants: 'Lonches Akron, Mexican street food concessions',
            security: 'High (Level 2)',
            medical: 'North Concourse Urgent Clinic',
            emergency: '+52 (33) 3777-5700',
            address: 'Circuito J.V. 8500, Zapopan, Jalisco 45019',
            description: 'Estadio Akron features a beautiful circular volcano design concept with a grass-covered outer slope, fitting seamlessly into the surrounding natural valley.',
            upcomingMatches: [
                { date: 'June 18, 2026', teams: 'Group Stage Match', time: '17:30 CST' }
            ],
            layoutData: {
                nodes: []
            }
        },
        {
            id: 'monterrey',
            name: 'Estadio BBVA',
            city: 'Monterrey',
            country: 'Mexico',
            flag: '🇲🇽',
            capacity: '53,500',
            matches: '4 Matches',
            weather: '31°C, Dry',
            parking: 'BBVA Parking Precinct (8,000 spaces)',
            metro: 'Metrorrey Line 1 (Exposicion Station + Shuttle)',
            hotels: 'Fiesta Americana Monterrey, Camino Real Fashion Drive',
            accessibility: 'Step-free entrance portals, accessible toilets, priority desks',
            restaurants: 'Cabrito BBVA grill concessions, local taco stands',
            security: 'High (Level 2)',
            medical: 'Section 112 First Aid Station',
            emergency: '+52 (81) 8127-1500',
            address: 'Av. Pablo Livas 2011, Guadalupe, Nuevo León 67190',
            description: 'Estadio BBVA is nicknamed "El Gigante de Acero" due to its steel structure design. It features breathtaking views of the Cerro de la Silla mountain.',
            upcomingMatches: [
                { date: 'June 14, 2026', teams: 'Group Stage Match', time: '19:30 CST' }
            ],
            layoutData: {
                nodes: []
            }
        }
    ]
};

// ─── Sound System (Synthesizer via Web Audio API) ───
let audioCtx = null;
function playAlarmChime() {
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }

        // Create oscillator for siren beep
        let osc = audioCtx.createOscillator();
        let gainNode = audioCtx.createGain();

        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        // Modulate frequency to sound like emergency beep
        osc.frequency.linearRampToValueAtTime(1200, audioCtx.currentTime + 0.3);
        osc.frequency.linearRampToValueAtTime(800, audioCtx.currentTime + 0.6);

        gainNode.gain.setValueAtTime(0.15, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.65);

        osc.start();
        osc.stop(audioCtx.currentTime + 0.7);
    } catch (e) {
        console.warn('Web Audio synthesis blocked by user interaction requirements.');
    }
}

// ─── Initialize ───
document.addEventListener('DOMContentLoaded', () => {
    initAppRouting();
    initMobileNav();
    initNotificationsFeed();
    initVoiceAssistant();
    initNavigationMap();
    initCommandCenter();
    initSOSSystem();
    initAccessibility();
    initSmartTransport();
    initUserProfile();
    initAnalytics();
    
    // Initialize New Modules
    initHostCities();
    initStadiumDetails();
    initDigitalMap();
    initBrainConnectome();
    initMatchCompanion();
    initIncidentReporter();
    initSustainability();
    initThemeToggle();
    initCommandPalette();
    initFamilyGuardian();
    initCrowdAI();
    enhanceTransportTimers();

    // Trigger URL deep link check
    initNavigationFromURL();
});

// ─── 1. ROUTING & TAB NAVIGATION ───
const tabTitles = {
    'cities': 'Host Cities Hub',
    'stadium': 'Venue Details Console',
    'map': 'Digital Stadium Twin Map',
    'voice': 'AI Voice Copilot',
    'navigation': 'AI Indoor Navigation',
    'crowd': 'Live Crowd AI Forecast',
    'command': 'AI Command Center',
    'brain': 'AI Stadium Brain Connectome',
    'family': 'Family Guardian Hub',
    'emergency': 'Emergency Response Center',
    'transport': 'Smart Transport Console',
    'match': 'AI Match Companion',
    'accessibility': 'Accessibility Dashboard',
    'reporter': 'Surveillance Incident Reporter',
    'sustainability': 'AI Sustainability Dashboard',
    'profile': 'Spectator Profile & Digital Ticket',
    'notifications': 'Live Notifications Feed',
    'analytics': 'AI Enterprise Analytics'
};

function initAppRouting() {
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const targetTab = item.dataset.tab;
            setActiveTab(targetTab);
        });
    });

    // Header Bell, Avatar & Search shortcuts
    document.getElementById('headerBellBtn').addEventListener('click', () => setActiveTab('notifications'));
    document.getElementById('headerAvatarBtn').addEventListener('click', () => setActiveTab('profile'));
    document.getElementById('headerSearchBoxTrigger').addEventListener('click', () => toggleCommandPalette(true));
}

function setActiveTab(tabId) {
    if (!tabTitles[tabId]) return;

    appState.activeTab = tabId;

    // Toggle active sidebar item
    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.dataset.tab === tabId) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });

    // Toggle active panel
    document.querySelectorAll('.tab-panel').forEach(panel => {
        if (panel.id === `panel-${tabId}`) {
            panel.classList.add('active');
        } else {
            panel.classList.remove('active');
        }
    });

    // Update Header title
    document.getElementById('headerTitle').textContent = tabTitles[tabId];

    // Push URL search parameters state
    const cleanUrl = `${window.location.protocol}//${window.location.host}${window.location.pathname}?tab=${tabId}`;
    window.history.pushState({ path: cleanUrl }, '', cleanUrl);

    // Apple-level Loading Skeleton simulation for dashboards
    const panel = document.getElementById(`panel-${tabId}`);
    const complexTabs = ['command', 'analytics', 'map', 'stadium', 'brain', 'sustainability', 'cities', 'family'];
    if (panel && complexTabs.includes(tabId)) {
        let skeletonOverlay = panel.querySelector('.loading-skeleton-overlay');
        if (!skeletonOverlay) {
            skeletonOverlay = document.createElement('div');
            skeletonOverlay.className = 'loading-skeleton-overlay';
            skeletonOverlay.innerHTML = `
                <div class="loading-skeleton" style="height: 65px; width: 100%;"></div>
                <div class="loading-skeleton" style="height: 200px; width: 100%;"></div>
                <div class="loading-skeleton" style="height: 120px; width: 100%;"></div>
            `;
            panel.style.position = 'relative';
            panel.appendChild(skeletonOverlay);
        } else {
            skeletonOverlay.classList.remove('fade-out');
            skeletonOverlay.style.display = 'flex';
        }
        
        const otherChildren = Array.from(panel.children).filter(child => child !== skeletonOverlay);
        otherChildren.forEach(child => {
            child.style.filter = 'blur(10px)';
            child.style.transition = 'filter 0.25s ease-out';
        });

        setTimeout(() => {
            skeletonOverlay.classList.add('fade-out');
            otherChildren.forEach(child => {
                child.style.filter = 'none';
            });
            setTimeout(() => {
                skeletonOverlay.style.display = 'none';
            }, 250);

            // Re-run specific module updates
            if (tabId === 'cities') {
                renderHostCitiesList();
            } else if (tabId === 'stadium') {
                populateStadiumSelector();
                init3DStadium();
            } else if (tabId === 'map') {
                renderMapMarkers();
            } else if (tabId === 'brain') {
                initBrainSVG();
            } else if (tabId === 'family') {
                startRadarSweep();
            } else if (tabId === 'match') {
                initPitchHeatmap();
            } else if (tabId === 'reporter') {
                initSurveillanceCamera();
            }
        }, 400);
    } else {
        if (tabId === 'voice') {
            resizeVoiceCanvas();
        }
    }
}

function initNavigationFromURL() {
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');
    if (tabParam && tabTitles[tabParam]) {
        setActiveTab(tabParam);
    }
}

// ─── Mobile sidebar menu ───
function initMobileNav() {
    const sidebar = document.getElementById('appSidebar');
    const toggleBtn = document.getElementById('sidebarToggleBtn');
    const closeBtn = document.getElementById('sidebarCloseBtn');

    toggleBtn.addEventListener('click', () => {
        sidebar.classList.add('mobile-open');
    });

    closeBtn.addEventListener('click', () => {
        sidebar.classList.remove('mobile-open');
    });

    // Close on nav click (mobile viewport helper)
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', () => {
            sidebar.classList.remove('mobile-open');
        });
    });
}

// ─── 2. NOTIFICATIONS CENTER ───
function initNotificationsFeed() {
    const filterButtons = document.querySelectorAll('.filter-tab-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderNotifications(btn.dataset.filter);
        });
    });

    document.getElementById('notifClearAllBtn').addEventListener('click', () => {
        appState.notifications = [];
        updateNotificationBadges();
        renderNotifications('all');
    });

    renderNotifications('all');
    updateNotificationBadges();
}

function updateNotificationBadges() {
    const unreadCount = appState.notifications.filter(n => !n.read).length;
    const badgeSidebar = document.getElementById('navNotificationBadge');
    const badgeHeader = document.getElementById('headerNotificationBadge');

    badgeSidebar.textContent = unreadCount;
    badgeHeader.textContent = unreadCount;

    badgeSidebar.style.display = unreadCount > 0 ? 'block' : 'none';
    badgeHeader.style.display = unreadCount > 0 ? 'flex' : 'none';
}

function renderNotifications(filter = 'all') {
    const container = document.getElementById('notificationsFeedList');
    if (!container) return;

    let filtered = appState.notifications;
    if (filter === 'security') {
        filtered = appState.notifications.filter(n => n.type === 'security');
    } else if (filter === 'match') {
        filtered = appState.notifications.filter(n => n.type === 'match');
    }

    if (filtered.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="padding: 40px; text-align: center; color: var(--text-tertiary);">
                <p>📭 All clear. No new notifications.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filtered.map((notif, index) => `
        <div class="notif-feed-item ${notif.read ? '' : 'unread'}" data-id="${notif.id}">
            <div class="icon">${notif.icon}</div>
            <div class="content-body">
                <div class="title">${notif.title}</div>
                <div class="desc">${notif.desc}</div>
                <div class="time-meta">${notif.time}</div>
            </div>
            <button class="dismiss-btn" onclick="dismissNotification(${notif.id})" title="Dismiss Alert">✕</button>
        </div>
    `).join('');
}

function dismissNotification(id) {
    appState.notifications = appState.notifications.filter(n => n.id !== id);
    updateNotificationBadges();
    const activeFilter = document.querySelector('.filter-tab-btn.active').dataset.filter;
    renderNotifications(activeFilter);
}

function pushNotification(type, title, desc, icon = 'ℹ️') {
    const newNotif = {
        id: Date.now(),
        type,
        title,
        desc,
        time: 'Just now',
        read: false,
        icon
    };
    appState.notifications.unshift(newNotif);
    updateNotificationBadges();
    if (appState.activeTab === 'notifications') {
        const activeFilter = document.querySelector('.filter-tab-btn.active').dataset.filter;
        renderNotifications(activeFilter);
    }
}

// ─── 3. AI VOICE ASSISTANT ───
let micListening = false;
let waveAnimationId = null;

function initVoiceAssistant() {
    const micBtn = document.getElementById('voiceMicBtn');
    const inputField = document.getElementById('chatTextInput');
    const sendBtn = document.getElementById('chatSendBtn');

    micBtn.addEventListener('click', () => {
        toggleMicListening();
    });

    sendBtn.addEventListener('click', () => {
        handleUserTextInput();
    });

    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleUserTextInput();
    });

    // Suggested Chips handlers
    document.querySelectorAll('.prompt-chip').forEach(chip => {
        chip.addEventListener('click', () => {
            const query = chip.dataset.prompt;
            postUserMessage(query);
            simulateAIResponse(query);
        });
    });

    // Voice Output slider
    document.getElementById('voiceOutputToggle').addEventListener('change', (e) => {
        appState.voiceOutputActive = e.target.checked;
    });

    // Emergency direct buttons
    document.getElementById('quickEmergencySOS').addEventListener('click', () => {
        setActiveTab('emergency');
        startSOSCountdown();
    });
    document.getElementById('quickMedicalAssist').addEventListener('click', () => {
        postUserMessage("Requesting medical assistance.");
        simulateAIResponse("Emergency Medical alert sent. Responders are dispatching to Section 104 Corridor 12.");
        pushIncident('Medical', 'Emergency assistance request from spectator.', 'high');
    });
    document.getElementById('quickSecurityAlert').addEventListener('click', () => {
        postUserMessage("Security incident report.");
        simulateAIResponse("Venue Marshals alerted. A security officer is navigating to Section 104.");
        pushIncident('Security', 'Spectator logged security warning.', 'moderate');
    });

    resizeVoiceCanvas();
    window.addEventListener('resize', resizeVoiceCanvas);
}

function resizeVoiceCanvas() {
    const canvas = document.getElementById('waveformCanvas');
    if (!canvas) return;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
}

function toggleMicListening() {
    const micBtn = document.getElementById('voiceMicBtn');
    const statusText = document.getElementById('micStatusText');
    micListening = !micListening;

    if (micListening) {
        micBtn.classList.add('active');
        statusText.textContent = "Listening...";
        startWaveformAnimation();
        
        // Auto resolve speech after 3 seconds of simulated talking
        setTimeout(() => {
            if (micListening) {
                toggleMicListening();
                // Speak a random query
                const queries = [
                    "How to get to restroom from Seat B23?",
                    "When is the next Red Line metro?",
                    "Is there elevator access to Level 2?"
                ];
                const randomQ = queries[Math.floor(Math.random() * queries.length)];
                postUserMessage(randomQ);
                simulateAIResponse(randomQ);
            }
        }, 3200);
    } else {
        micBtn.classList.remove('active');
        statusText.textContent = "Click to Speak";
        stopWaveformAnimation();
    }
}

function startWaveformAnimation() {
    const canvas = document.getElementById('waveformCanvas');
    const ctx = canvas.getContext('2d');
    let phase = 0;

    function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(26, 60, 143, 0.4)';
        ctx.lineWidth = 1.5;

        // Draw multiple overlapping sine waves
        for (let j = 0; j < 3; j++) {
            ctx.beginPath();
            const amplitude = (canvas.height / 3) * (1 - j * 0.2);
            for (let i = 0; i < canvas.width; i++) {
                const x = i;
                const y = canvas.height / 2 + Math.sin(phase + i * 0.05 + j * 0.5) * amplitude;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
        }

        phase += 0.15;
        waveAnimationId = requestAnimationFrame(draw);
    }
    draw();
}

function stopWaveformAnimation() {
    if (waveAnimationId) {
        cancelAnimationFrame(waveAnimationId);
    }
    const canvas = document.getElementById('waveformCanvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function handleUserTextInput() {
    const input = document.getElementById('chatTextInput');
    const text = input.value.trim();
    if (!text) return;

    postUserMessage(text);
    input.value = '';
    simulateAIResponse(text);
}

function postUserMessage(msgText) {
    const chatContainer = document.getElementById('voiceChatMessages');
    const userMsg = document.createElement('div');
    userMsg.className = 'message user-msg glass-card';
    userMsg.innerHTML = `<p>${msgText}</p>`;
    chatContainer.appendChild(userMsg);
    chatContainer.scrollTop = chatContainer.scrollHeight;
}

function simulateAIResponse(userPrompt) {
    const indicator = document.getElementById('chatTypingIndicator');
    indicator.style.display = 'flex';

    setTimeout(() => {
        indicator.style.display = 'none';
        
        const lang = document.getElementById('appLanguageSelect').value;
        const normalized = userPrompt.toLowerCase();
        
        // Dynamic Response Data in 6 languages
        const translations = {
            en: {
                default: "I am your StadiumOS Copilot. You can ask about parking, seats, metro schedules, gates, food concessions, or request emergency aid.",
                route: "Route generated to Seat B23: Enter through Gate B, walk straight to the lobby, ascend escalator E4 to Level 2. Seat B23 is 40 meters along Corridor B. Est: 4 minutes.",
                metro: "Metro service is normal. The next Red Line train towards Doha Downtown departs in 3 minutes from Lusail Station. Commuter loops are running every 2 minutes.",
                restroom: "The nearest restroom is located 20 meters to the left of Concourse Corridor 12 (adjacent to Section 104). It is wheelchair accessible.",
                food: "The nearest food courts are Concession Stand 4 (Tacos Azteca) and Burger Plaza, located straight ahead in Corridor 8.",
                parking: "General parking is open at Lot Yellow (Section 4) with 60% occupancy. Lot Blue is 85% full. We suggest Lot Yellow for direct entry via Gate A.",
                emergency: "⚠️ EMERGENCY PROTOCOL INITIATED: A security unit has been dispatched to your location. Medical personnel are on standby. Stand by for status updates.",
                translate: "Translation Service: 'Welcome to the FIFA World Cup 2026! Please follow the green lights for accessible routes.'",
                shortcut: "Shortcut action launched: Interactive Map opened and path to nearest elevator mapped."
            },
            es: {
                default: "Soy su copiloto de StadiumOS. Puede preguntar sobre estacionamiento, asientos, horarios de metro, puertas de acceso, puestos de comida o solicitar asistencia de emergencia.",
                route: "Ruta generada al Asiento B23: Ingrese por la Puerta B, camine recto hacia el vestíbulo, suba la escalera mecánica E4 al Nivel 2. El asiento B23 está a 40 metros del pasillo B. Est: 4 minutos.",
                metro: "El servicio de metro es normal. El próximo tren de la Línea Roja hacia Doha Downtown sale en 3 minutos de la estación de Lusail. Intervalos de 2 minutos.",
                restroom: "El baño más cercano está ubicado a 20 metros a la izquierda del pasillo del concourse 12 (junto a la Sección 104). Cuenta con acceso para sillas de ruedas.",
                food: "Los puestos de comida más cercanos son el Puesto 4 (Tacos Azteca) y Burger Plaza, ubicados recto en el pasillo 8.",
                parking: "El estacionamiento general está abierto en el Lote Amarillo (Sección 4) con 60% de ocupación. Sugerimos el Lote Amarillo para ingresar directo por la Puerta A.",
                emergency: "⚠️ PROTOCOLO DE EMERGENCIA: Una patrulla de seguridad ha sido enviada a su ubicación. El personal médico está en camino. Manténgase a la espera.",
                translate: "Servicio de traducción: '¡Bienvenidos a la Copa Mundial de la FIFA 2026! Siga las luces verdes para rutas accesibles.'",
                shortcut: "Acceso rápido activado: Mapa interactivo abierto y ruta al elevador más cercano trazada."
            },
            fr: {
                default: "Je suis votre copilote StadiumOS. Vous pouvez poser des questions sur le parking, les sièges, le métro, les concessions alimentaires ou demander de l'aide d'urgence.",
                route: "Itinéraire généré vers le Siège B23 : Entrez par la Porte B, marchez tout droit jusqu'au hall, montez l'escalateur E4 jusqu'au Niveau 2. Le siège B23 est à 40 mètres. Est : 4 minutes.",
                metro: "Le service de métro est normal. Le prochain train de la Ligne Rouge vers le centre de Doha part dans 3 minutes de la station Lusail.",
                restroom: "Les toilettes les plus proches sont situées à 20 mètres à gauche du couloir 12 (à côté de la Section 104). Accessible aux personnes en fauteuil roulant.",
                food: "Les stands de nourriture les plus proches sont le Stand 4 (Tacos Azteca) et Burger Plaza, situés dans le couloir 8.",
                parking: "Le parking général est ouvert au Lot Jaune (Section 4) avec 60% d'occupation. Nous vous conseillons le Lot Jaune pour un accès par la Porte A.",
                emergency: "⚠️ PROTOCOLE D'URGENCE INITIÉ : Une unité de sécurité a été envoyée à votre emplacement. Restez en ligne pour de plus amples informations.",
                translate: "Service de traduction: 'Bienvenue à la Coupe du Monde de la FIFA 2026! Veuillez suivre les balises vertes pour les chemins accessibles.'",
                shortcut: "Raccourci activé: Carte interactive ouverte et itinéraire vers l'ascenseur le plus proche tracé."
            },
            ta: {
                default: "நான் உங்கள் StadiumOS உதவியாளர். வாகன நிறுத்துமிடம், இருக்கைகள், மெட்ரோ நேரங்கள், நுழைவாயில்கள், உணவகங்கள் அல்லது அவசர உதவி பற்றி நீங்கள் கேட்கலாம்.",
                route: "இருக்கை B23 க்கான வழி: நுழைவாயில் B வழியாக உள்ளே நுழையவும், நேராக மண்டபத்திற்குச் சென்று, மின்படிக்கட்டு E4 மூலம் நிலை 2 க்குச் செல்லவும். இருக்கை B23 தாழ்வாரம் B இல் 40 மீட்டர் தொலைவில் உள்ளது. தோராய நேரம்: 4 நிமிடங்கள்.",
                metro: "மெطقة சேவை சாதாரணமாக உள்ளது. தோஹா டவுன்டவுன் செல்லும் அடுத்த ரெட் லைன் ரயில் 3 நிமிடங்களில் லுசைல் நிலையத்திலிருந்து புறப்படும்.",
                restroom: "அருகிலுள்ள கழிப்பறை கான்ஹவுஸ் தாழ்வாரம் 12 இன் இடதுபுறத்தில் 20 மீட்டர் தொலைவில் உள்ளது (பிரிவு 104 க்கு அருகில்). இது சக்கர நாற்காலி அணுகல் கொண்டது.",
                food: "அருகிலுள்ள உணவகங்கள் கான்செஷன் ஸ்டாண்ட் 4 (டகோஸ் அஸ்டெகா) மற்றும் பர்கர் பிளாசா, தாழ்வாரம் 8 இல் நேராக உள்ளன.",
                parking: "மஞ்சள் வாகன நிறுத்துமிடம் (பிரிவு 4) 60% இடங்களுடன் திறக்கப்பட்டுள்ளது. நுழைவாயில் A வழியாக நேரடியாக நுழைய மஞ்சள் தளத்தை பரிந்துரைக்கிறோம்.",
                emergency: "⚠️ அவசர கால நெறிமுறை தொடங்கப்பட்டது: பாதுகாப்புப் பிரிவு உங்கள் இருப்பிடத்திற்கு அனுப்பப்பட்டுள்ளது. தயவுசெய்து அதே இடத்தில் காத்திருக்கவும்.",
                translate: "மொழிபெயர்ப்பு சேவை: 'ஃபிஃபா உலகக் கோப்பை 2026 க்கு உங்களை வரவேற்கிறோம்! சக்கர நாற்காலி வழிகளுக்கு பச்சை விளக்குகளைப் பின்பற்றவும்.'",
                shortcut: "வழி குறுக்குவழி தொடங்கப்பட்டது: வரைபடம் திறக்கப்பட்டு அருகிலுள்ள லிஃப்ட் பாதை வரையப்பட்டது."
            },
            hi: {
                default: "मैं आपका StadiumOS सहायक हूँ। आप पार्किंग, सीटों, मेट्रो शेड्यूल, गेट, फूड कोर्ट या आपातकालीन सहायता के बारे में पूछ सकते हैं।",
                route: "सीट B23 के लिए मार्ग: गेट B से प्रवेश करें, सीधे लॉबी में जाएं, एस्केलेटर E4 से स्तर 2 पर जाएं। सीट B23 कॉरिडोर B में 40 मीटर की दूरी पर है। अनु. समय: 4 मिनट.",
                metro: "मेट्रो सेवा सामान्य है। दोहा डाउनटाउन के लिए अगली रेड लाइन ट्रेन 3 मिनट में लुसैल स्टेशन से प्रस्थान करेगी।",
                restroom: "निकटतम शौचालय कॉनकोर्स कॉरिडोर 12 के बाईं ओर 20 मीटर (धारा 104 के बगल में) पर स्थित है। यह व्हीलचेयर अनुकूल है।",
                food: "निकटतम फूड कोर्ट कंसेशन स्टैंड 4 (टैकोस अज़्टेका) और बर्गर प्लाज़ा हैं, जो कॉरिडोर 8 में सीधे आगे हैं।",
                parking: "सामान्य पार्किंग पीली लॉट (धारा 4) में 60% अधिभोग के साथ खुली है। हम गेट A के माध्यम से सीधे प्रवेश के लिए पीली लॉट की सलाह देते हैं।",
                emergency: "⚠️ आपातकालीन प्रोटोकॉल शुरू: सुरक्षा दल आपके स्थान पर भेज दिया गया है। चिकित्सा कर्मी अलर्ट पर हैं। कृपया प्रतीक्षा करें।",
                translate: "अनुवाद सेवा: 'फीफा विश्व कप 2026 में आपका स्वागत है! सुलभ मार्गों के लिए हरी बत्तियों का पालन करें।'",
                shortcut: "शॉर्टकट सक्रिय: इंटरैक्टिव मानचित्र खोला गया और निकटतम लिफ्ट का मार्ग दिखाया गया।"
            },
            ar: {
                default: "أنا مساعدك الذكي لـ StadiumOS. يمكنك الاستفسار عن مواقف السيارات، المقاعد، مواعيد المترو، البوابات، منافذ الطعام أو طلب المساعدة الطارئة.",
                route: "تم تحديد المسار إلى المقعد B23: ادخل عبر البوابة B، ثم اذهب مباشرة نحو البهو الصعود عبر السلم الكهربائي E4 للطابق 2. المقعد على بعد 40 متر في الممر B. الوقت المقدر: 4 دقائق.",
                metro: "خدمة المترو تعمل بشكل طبيعي. القطار القادم للخط الأحمر المتجه لوسط الدوحة يغادر بعد 3 دقائق من محطة لوسيل. تردد الرحلات دقيقتين.",
                restroom: "أقرب دورة مياه تقع على بعد 20 مترًا يسار ممر الصالة 12 (بجوار القسم 104). وهي مهيأة للكراسي المتحركة.",
                food: "أقرب منطقة مطاعم هي المنفذ 4 (تاكوز أزتيكا) وبلازا البرجر، وتقع في الممر 8 أمامك مباشرة.",
                parking: "المواقف العامة مفتوحة في الموقف الأصفر (القسم 4) بنسبة إشغال 60%. نقترح الموقف الأصفر لسهولة الدخول مباشرة عبر البوابات A.",
                emergency: "⚠️ تم تفعيل بروتوكول الطوارئ: تم إرسال دورية أمنية إلى موقعك فورًا، طاقم طبي في حالة تأهب. يرجى الانتظار في مكان آمن.",
                translate: "خدمة الترجمة: 'مرحبًا بكم في كأس العالم فيفا 2026! يرجى اتباع المصابيح الخضراء للممرات المخصصة لذوي الاحتياجات الخاصة.'",
                shortcut: "تم تفعيل اختصار الملاحة: فتح الخريطة التفاعلية وتحديد المسار إلى أقرب مصعد."
            }
        };

        const activeTrans = translations[lang] || translations.en;
        let reply = activeTrans.default;

        if (normalized.includes('seat') || normalized.includes('route') || normalized.includes('guidance') || normalized.includes('find my seat')) {
            reply = activeTrans.route;
        } else if (normalized.includes('metro') || normalized.includes('train')) {
            reply = activeTrans.metro;
        } else if (normalized.includes('toilet') || normalized.includes('restroom')) {
            reply = activeTrans.restroom;
        } else if (normalized.includes('food') || normalized.includes('restaurant') || normalized.includes('eat') || normalized.includes('court')) {
            reply = activeTrans.food;
        } else if (normalized.includes('parking') || normalized.includes('car')) {
            reply = activeTrans.parking;
        } else if (normalized.includes('emergency') || normalized.includes('medical') || normalized.includes('sos') || normalized.includes('help')) {
            reply = activeTrans.emergency;
            pushIncident('SOS Voice Alert', 'Voice assistance emergency flagged by user.', 'high');
        } else if (normalized.includes('translate') || normalized.includes('language')) {
            reply = activeTrans.translate;
        } else if (normalized.includes('shortcut') || normalized.includes('map')) {
            reply = activeTrans.shortcut;
        }

        const chatContainer = document.getElementById('voiceChatMessages');
        const aiMsg = document.createElement('div');
        aiMsg.className = 'message ai-msg glass-card';
        aiMsg.innerHTML = `<p>${reply}</p>`;
        chatContainer.appendChild(aiMsg);
        chatContainer.scrollTop = chatContainer.scrollHeight;

        if (appState.voiceOutputActive) {
            speakVoiceReply(reply);
        }
    }, 1500);
}

function speakVoiceReply(phrase) {
    if (!('speechSynthesis' in window)) return;
    
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(phrase);
    const lang = document.getElementById('appLanguageSelect').value;
    
    if (lang === 'es') utterance.lang = 'es-ES';
    else if (lang === 'ar') utterance.lang = 'ar-QA';
    else if (lang === 'fr') utterance.lang = 'fr-FR';
    else if (lang === 'ta') utterance.lang = 'ta-IN';
    else if (lang === 'hi') utterance.lang = 'hi-IN';
    else utterance.lang = 'en-US';

    window.speechSynthesis.speak(utterance);
}

// ─── 4. SMART STADIUM NAVIGATION ───
function initNavigationMap() {
    const navForm = document.getElementById('navigationForm');
    const a11yFormToggle = document.getElementById('navA11yToggle');
    const navSelector = document.getElementById('navStadiumSelector');

    if (navForm) {
        navForm.addEventListener('submit', (e) => {
            e.preventDefault();
            calculateMapRoute();
        });
    }

    if (a11yFormToggle) {
        a11yFormToggle.addEventListener('change', (e) => {
            appState.a11y.wheelchairPaths = e.target.checked;
            document.getElementById('a11yWheelchairDefaultToggle').checked = e.target.checked;
            if (document.getElementById('navRouteStats').style.display === 'flex') {
                calculateMapRoute();
            }
        });
    }

    if (navSelector) {
        navSelector.addEventListener('change', (e) => {
            changeActiveNavStadium(e.target.value);
        });
    }

    document.getElementById('mapViewL2').addEventListener('click', () => {
        document.getElementById('mapViewL2').classList.add('active');
        document.getElementById('mapViewL1').classList.remove('active');
        document.getElementById('mapTitleText').textContent = "Stadium Floor Level 2 — General Map";
    });

    document.getElementById('mapViewL1').addEventListener('click', () => {
        document.getElementById('mapViewL1').classList.add('active');
        document.getElementById('mapViewL2').classList.remove('active');
        document.getElementById('mapTitleText').textContent = "Stadium Floor Level 1 — Concourse Level";
    });
}

function changeActiveNavStadium(stadiumId) {
    const detailsSelector = document.getElementById('stadiumDetailsSelector');
    if (detailsSelector && detailsSelector.value !== stadiumId) {
        detailsSelector.value = stadiumId;
        changeActiveStadium(stadiumId);
    }
    renderMapMarkers();
    
    // Clear route lines on stadium change
    document.getElementById('mapActivePath').setAttribute('d', '');
    document.getElementById('mapActiveA11yPath').setAttribute('d', '');
    document.getElementById('navRouteStats').style.display = 'none';
    document.getElementById('navDirectionsList').style.display = 'none';
    
    pushNotification('transport', 'Venue Map Updated', `Loaded navigation layout coordinates for the active stadium.`, '🗺️');
}

function calculateMapRoute() {
    const startSelect = document.getElementById('navStartSelect');
    const destInput = document.getElementById('navDestInput');
    const statsContainer = document.getElementById('navRouteStats');
    const stepsContainer = document.getElementById('navDirectionsList');
    const pathLineStandard = document.getElementById('mapActivePath');
    const pathLineA11y = document.getElementById('mapActiveA11yPath');
    const stepsList = document.getElementById('navStepsContainer');

    if (!startSelect || !destInput || !statsContainer || !stepsContainer || !stepsList) return;

    statsContainer.style.display = 'flex';
    stepsContainer.style.display = 'block';

    const startVal = startSelect.value;
    const destText = destInput.value.toLowerCase();

    // Map Coordinates lookup
    const coordinates = {
        gate_b: { x: 250, y: 328, name: 'Entrance Gate B (South Portal)' },
        gate_a: { x: 250, y: 25, name: 'Entrance Gate A (North Portal)' },
        parking_blue: { x: 130, y: 240, name: 'Parking Lot Blue' }
    };

    const startNode = coordinates[startVal] || coordinates.gate_b;
    let endNode = { x: 380, y: 230, name: 'Seat B23 (Section 104)' }; // Default
    let destType = 'seat';

    if (destText.includes('restroom') || destText.includes('toilet') || destText.includes('washroom')) {
        endNode = { x: 100, y: 270, name: 'Restroom Section 104' };
        destType = 'restroom';
    } else if (destText.includes('food') || destText.includes('eat') || destText.includes('restaurant') || destText.includes('burger')) {
        endNode = { x: 250, y: 80, name: 'Food Court North' };
        destType = 'food';
    } else if (destText.includes('medical') || destText.includes('aid') || destText.includes('first aid')) {
        endNode = { x: 130, y: 175, name: 'First Aid Medical Hub' };
        destType = 'medical';
    } else if (destText.includes('parking')) {
        endNode = { x: 250, y: 328, name: 'Gate B Exit & Transit Parking' };
        destType = 'parking';
    } else if (destText.includes('info') || destText.includes('help') || destText.includes('desk')) {
        endNode = { x: 300, y: 270, name: 'Information Desk Gate B' };
        destType = 'info';
    } else if (destText.includes('gate a')) {
        endNode = { x: 250, y: 25, name: 'Gate A Portal' };
        destType = 'gate';
    }

    // Position current location marker to start node coordinates
    const curLocMarker = document.getElementById('mapCurrentLocMarker');
    if (curLocMarker) {
        curLocMarker.setAttribute('transform', `translate(${startNode.x}, ${startNode.y})`);
    }

    // Generate Path SVG String
    let pathD = '';
    let distance = 0;
    let time = 0;
    let traffic = 'Low Density';
    let pathColorClass = 'green';

    // Standard vs accessible paths routing simulation
    if (appState.a11y.wheelchairPaths) {
        distance = 460;
        time = 7;
        traffic = 'Step-Free Priority (Optimal)';
        
        // Route path segments wrapping around inner ring elevators
        pathD = `M ${startNode.x},${startNode.y} L 130,110 L 250,80 L 370,110 L ${endNode.x},${endNode.y}`;
        
        pathLineStandard.style.display = 'none';
        pathLineA11y.style.display = 'block';
        pathLineA11y.setAttribute('d', pathD);
        
        stepsList.innerHTML = `
            <li>🛫 Start: Depart from <b>${startNode.name}</b></li>
            <li>♿ <b>Accessibility Mode</b>: Head left along the priority step-free corridor (60m)</li>
            <li>🛗 Take Elevator West to Level 2 (No-stairs zone)</li>
            <li>🚶 Proceed along the tactile flooring guide directly to <b>${endNode.name}</b> (90m)</li>
            <li>📈 Status: <b>${traffic}</b></li>
        `;
    } else {
        distance = 310;
        time = 4;
        traffic = 'Medium Congestion (Concourse)';
        
        // Standard route segments using escalators and corridors
        pathD = `M ${startNode.x},${startNode.y} L 130,240 L 130,110 L ${endNode.x},${endNode.y}`;
        
        pathLineA11y.style.display = 'none';
        pathLineStandard.style.display = 'block';
        pathLineStandard.setAttribute('d', pathD);

        stepsList.innerHTML = `
            <li>🛫 Start: Depart from <b>${startNode.name}</b></li>
            <li>🚶 Walk straight into the concourse Level 1 lobby (40m)</li>
            <li>🪜 Ascend Escalator E4 to Level 2 corridor (80m)</li>
            <li>🏁 Turn right and walk 50m along Corridor B to <b>${endNode.name}</b></li>
            <li>📈 Status: <b>${traffic}</b></li>
        `;
    }

    document.getElementById('navRouteDist').textContent = `${distance} meters`;
    document.getElementById('navRouteTime').textContent = `~ ${time} minutes`;

    playAlarmChime();
}

// ─── 5. AI COMMAND CENTER ───
let ccTickerInterval = null;

function initCommandCenter() {
    ccTickerInterval = setInterval(() => {
        if (appState.activeTab === 'command') {
            // Increment attendance metric by small increments
            if (appState.kpi.attendance < appState.kpi.maxCapacity - 500) {
                appState.kpi.attendance += Math.floor(Math.random() * 8) + 1;
                document.getElementById('kpiAttendance').textContent = appState.kpi.attendance.toLocaleString();
            }

            // Fluctuate energy usage
            appState.kpi.energy = (85.0 + Math.random() * 1.5).toFixed(1);
            document.getElementById('kpiEnergy').textContent = `${appState.kpi.energy} MW/h`;
        }
    }, 4000);

    document.getElementById('commandCenterBroadcastBtn').addEventListener('click', () => {
        pushNotification('security', 'CRITICAL EVACUATION ALARM ISSUED', 'Operator broadcast emergency evacuation. Direct spectators to Exit Gates A & C.', '🚨');
        alert("🚨 EVACUATION ALARM BROADCASTED: Urgent alert has been dispatched to all digital signage boards and user profiles.");
    });
}

function resolveIncident(id) {
    appState.incidents = appState.incidents.filter(inc => inc.id !== id);
    appState.kpi.alerts = appState.incidents.length;
    
    // Update badge in CC widget
    document.getElementById('incidentBadgeCount').textContent = appState.kpi.alerts;
    document.getElementById('kpiAlertCount').textContent = appState.kpi.alerts;

    // Repopulate Incident Log
    const incidentContainer = document.getElementById('ccIncidentListContainer');
    incidentContainer.innerHTML = appState.incidents.map(inc => `
        <div class="incident-item priority-${inc.priority} glass-card">
            <div class="incident-meta">
                <span class="tag">${inc.type}</span>
                <span class="time">${inc.time}</span>
            </div>
            <p class="desc">${inc.desc}</p>
            <div class="actions">
                <span class="status-indicator">${inc.status}</span>
                <button class="resolve-btn" onclick="resolveIncident(${inc.id})">Clear</button>
            </div>
        </div>
    `).join('');

    if (appState.incidents.length === 0) {
        incidentContainer.innerHTML = `
            <div class="empty-state" style="padding: 20px; text-align: center; color: var(--text-tertiary);">
                <p>✓ All logged operational incidents resolved.</p>
            </div>
        `;
    }

    pushNotification('security', `Incident Cleared`, `Incident ID EV-${id} resolved by operator. Dispatch stood down.`, '✓');
}

function pushIncident(type, desc, priority) {
    const newInc = {
        id: Date.now(),
        type,
        time: 'Just now',
        desc,
        priority,
        status: '👮 Dispatching Rapid Response Team'
    };
    appState.incidents.push(newInc);
    appState.kpi.alerts = appState.incidents.length;

    // Update KPIs
    document.getElementById('kpiAlertCount').textContent = appState.kpi.alerts;
    
    // If command page is active, reload list
    const incidentContainer = document.getElementById('ccIncidentListContainer');
    if (incidentContainer) {
        document.getElementById('incidentBadgeCount').textContent = appState.kpi.alerts;
        resolveIncident(-1); // Cheat reload by calling with dummy id
    }
}

// ─── 6. EMERGENCY RESPONSE (SOS) ───
function initSOSSystem() {
    const sosBtn = document.getElementById('mainSOSButton');
    const cancelBtn = document.getElementById('sosCancelBtn');
    const statusFeedback = document.getElementById('sosStatusFeedback');

    sosBtn.addEventListener('click', () => {
        if (!appState.sosActive) {
            triggerSOSCountdown();
        }
    });

    cancelBtn.addEventListener('click', () => {
        resetSOSSystem();
    });
}

function triggerSOSCountdown() {
    appState.sosActive = true;
    appState.sosCountdown = 3;
    
    const sosBtn = document.getElementById('mainSOSButton');
    const cancelBtn = document.getElementById('sosCancelBtn');
    const countdownLabel = document.getElementById('sosCountdownLabel');
    const statusFeedback = document.getElementById('sosStatusFeedback');

    sosBtn.classList.add('sos-active');
    cancelBtn.style.display = 'block';

    countdownLabel.textContent = appState.sosCountdown;
    playAlarmChime();

    appState.sosTimerId = setInterval(() => {
        appState.sosCountdown--;
        if (appState.sosCountdown > 0) {
            countdownLabel.textContent = appState.sosCountdown;
            playAlarmChime();
        } else {
            clearInterval(appState.sosTimerId);
            countdownLabel.textContent = "ACTIVE";
            statusFeedback.innerHTML = `
                <div class="status-active-alert">
                    <h4>🚨 EMERGENCY DISPATCH COMMENCED</h4>
                    <p><b>Triangulation Coordinates:</b> Lat 25.42118 / Lon 51.48831 (Lusail Section 104)</p>
                    <p><b>Responder Dispatch:</b> Officer Sarah Connor (Stadium Security Unit B) dispatched. ETA is ~30 seconds.</p>
                </div>
            `;
            pushNotification('security', 'EMERGENCY SOS TRANSMITTED', 'Spectator triggered SOS from Sector 104. Dispatch coordinates sent to security center.', '🚨');
            
            // Loop alarm bleeps 3 times
            setTimeout(playAlarmChime, 500);
            setTimeout(playAlarmChime, 1000);
            setTimeout(playAlarmChime, 1500);
        }
    }, 1000);
}

function resetSOSSystem() {
    if (appState.sosTimerId) {
        clearInterval(appState.sosTimerId);
    }
    appState.sosActive = false;
    
    const sosBtn = document.getElementById('mainSOSButton');
    const cancelBtn = document.getElementById('sosCancelBtn');
    const countdownLabel = document.getElementById('sosCountdownLabel');
    const statusFeedback = document.getElementById('sosStatusFeedback');

    sosBtn.classList.remove('sos-active');
    cancelBtn.style.display = 'none';
    countdownLabel.textContent = "Ready";
    statusFeedback.innerHTML = `<p class="status-waiting">🟢 SOS system is armed. Triangulation checkpoints operational.</p>`;
}

// ─── 7. ACCESSIBILITY ASSISTANT ───
let signCanvasIntervalId = null;

function initAccessibility() {
    const textToggle = document.getElementById('a11yLargeTextToggle');
    const contrastToggle = document.getElementById('a11yContrastToggle');
    const wheelchairToggle = document.getElementById('a11yWheelchairDefaultToggle');

    textToggle.addEventListener('change', (e) => {
        appState.a11y.largeText = e.target.checked;
        if (e.target.checked) {
            document.body.classList.add('large-text-active');
        } else {
            document.body.classList.remove('large-text-active');
        }
    });

    contrastToggle.addEventListener('change', (e) => {
        appState.a11y.highContrast = e.target.checked;
        if (e.target.checked) {
            document.body.classList.add('high-contrast-active');
        } else {
            document.body.classList.remove('high-contrast-active');
        }
    });

    wheelchairToggle.addEventListener('change', (e) => {
        appState.a11y.wheelchairPaths = e.target.checked;
        // Sync with primary Navigation tab form toggler
        document.getElementById('navA11yToggle').checked = e.target.checked;
    });

    document.getElementById('a11yRequestVolunteerBtn').addEventListener('click', () => {
        alert("🙋 ASSISTANCE REQUESTED: Stadium operations volunteer has been assigned. Meet at Sector 104 Corridor 12 Info point in 5 mins.");
        pushNotification('security', 'Physical Aid Assigned', 'Spectator requested volunteer navigation assistance at Level 2 corridor 12.', '🙋');
    });

    startSignLanguageAnimation();
}

function startSignLanguageAnimation() {
    const canvas = document.getElementById('signLanguageCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = 300;
    canvas.height = 200;

    let time = 0;

    function renderSign() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Base dark background
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(0,0, canvas.width, canvas.height);

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';

        // Draw stick skeleton avatar translating ASL
        // Head
        ctx.beginPath();
        ctx.arc(150, 60, 14, 0, Math.PI * 2);
        ctx.stroke();

        // Spine
        ctx.beginPath();
        ctx.moveTo(150, 74);
        ctx.lineTo(150, 130);
        ctx.stroke();

        // Shoulders
        ctx.beginPath();
        ctx.moveTo(125, 85);
        ctx.lineTo(175, 85);
        ctx.stroke();

        // Hands translating (wavy motion lines)
        const leftHandWaveY = 80 + Math.sin(time * 0.15) * 20;
        const leftHandWaveX = 110 + Math.cos(time * 0.1) * 12;

        const rightHandWaveY = 85 + Math.cos(time * 0.2) * 22;
        const rightHandWaveX = 190 + Math.sin(time * 0.15) * 10;

        // Left arm
        ctx.beginPath();
        ctx.moveTo(125, 85);
        ctx.lineTo(leftHandWaveX, leftHandWaveY);
        ctx.stroke();

        // Right arm
        ctx.beginPath();
        ctx.moveTo(175, 85);
        ctx.lineTo(rightHandWaveX, rightHandWaveY);
        ctx.stroke();

        // Little dynamic indicator circle over hands to show sign motion paths
        ctx.fillStyle = 'var(--electric-cyan)';
        ctx.beginPath();
        ctx.arc(leftHandWaveX, leftHandWaveY, 4, 0, Math.PI*2);
        ctx.arc(rightHandWaveX, rightHandWaveY, 4, 0, Math.PI*2);
        ctx.fill();

        time++;
        requestAnimationFrame(renderSign);
    }
    renderSign();
}

// ─── 8. SMART TRANSPORT ───
let transportTimerInterval = null;

function initSmartTransport() {
    // Metro counters timer decrementing loops
    transportTimerInterval = setInterval(() => {
        if (appState.activeTab === 'transport') {
            document.querySelectorAll('.countdown-timers').forEach(group => {
                const primaryTimer = group.querySelector('.timer:first-child');
                let curVal = parseInt(primaryTimer.textContent);
                if (curVal > 1) {
                    primaryTimer.textContent = `${curVal - 1} min`;
                } else {
                    primaryTimer.textContent = `2 min`; // Reset Metro interval
                }
            });
        }
    }, 60000);
}

// ─── 9. USER PROFILE ───
function initUserProfile() {
    const card = document.getElementById('digitalTicketCard');
    
    // Apple ticket 3D mouse parallax hover interaction
    if (card) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / centerY * -15; // Max 15 degrees tilt
            const rotateY = (x - centerX) / centerX * 15;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    }

    document.getElementById('profileForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const updatedName = document.getElementById('profNameInput').value;
        alert(`✓ Settings Saved: Profile details for ${updatedName} updated successfully.`);
        pushNotification('profile', 'User Profile Saved', `Profile preferences and favorites updated by user.`, '👤');
    });
}

// ─── 10. ENTERPRISE ANALYTICS ───
function initAnalytics() {
    document.getElementById('analyticsExportCSVBtn').addEventListener('click', () => {
        exportTableToCSV('stadium_operations_report.csv');
    });

    document.getElementById('analyticsExportPDFBtn').addEventListener('click', () => {
        triggerPDFReportPrint();
    });
}

function exportTableToCSV(filename) {
    const csvRows = [];
    const table = document.getElementById('analyticsDataTableElement');
    const rows = table.querySelectorAll('tr');

    rows.forEach(row => {
        const cols = row.querySelectorAll('td, th');
        const rowData = [];
        cols.forEach(col => {
            // Remove comma tags inside content
            rowData.push(`"${col.textContent.trim().replace(/"/g, '""')}"`);
        });
        csvRows.push(rowData.join(','));
    });

    const csvContent = "data:text/csv;charset=utf-8," + csvRows.join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    pushNotification('profile', 'CSV Export Success', `Operations Log downloaded as CSV file.`, '📊');
}

function triggerPDFReportPrint() {
    const printFrame = document.getElementById('printReportFrame');
    const tableHtml = document.getElementById('analyticsDataTableElement').outerHTML;
    
    // Set content in hidden print container frame
    printFrame.innerHTML = `
        <div style="padding:40px; font-family:'Poppins', sans-serif;">
            <div style="display:flex; justify-content:space-between; border-bottom:3px solid #1A3C8F; padding-bottom:10px; margin-bottom:30px;">
                <h2>StadiumOS Operations Report</h2>
                <span>FIFA World Cup 2026</span>
            </div>
            <p><b>Lusail Stadium Management Console Live Logs</b></p>
            <p>Report Date: July 15, 2026 | Active Spectators: 88,412</p>
            <div style="margin-top:20px;">
                ${tableHtml}
            </div>
            <div style="margin-top:50px; font-size:11px; color:#888; text-align:center;">
                © 2026 StadiumOS Platform. Renders verified.
            </div>
        </div>
    `;

    // Trigger Print
    window.print();
    
    pushNotification('profile', 'PDF Export Printed', `Operations Log sent to browser print preview.`, '📊');
}

// ─── 11. HOST CITIES MODULE ───
function initHostCities() {
    document.querySelectorAll('#panel-cities .filter-chip').forEach(chip => {
        chip.addEventListener('click', (e) => {
            document.querySelectorAll('#panel-cities .filter-chip').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            renderHostCitiesList(chip.dataset.country);
        });
    });
    renderHostCitiesList('all');
}

function renderHostCitiesList(filter = 'all') {
    const grid = document.getElementById('hostCitiesGrid');
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = appState.stadiums.filter(s => {
        if (filter === 'all') return true;
        return s.country.toLowerCase() === filter.toLowerCase();
    });

    filtered.forEach(stadium => {
        const card = document.createElement('div');
        card.className = 'host-city-card glass-card';
        
        let stadiumIllustration = `
            <svg viewBox="0 0 300 160">
                <defs>
                    <linearGradient id="grad-${stadium.id}" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stop-color="#1A3C8F"/>
                        <stop offset="100%" stop-color="#00B4D8"/>
                    </linearGradient>
                </defs>
                <rect width="300" height="160" fill="#0A0F1C"/>
                <ellipse cx="150" cy="80" rx="110" ry="55" fill="none" stroke="url(#grad-${stadium.id})" stroke-width="2.5" opacity="0.6"/>
                <ellipse cx="150" cy="80" rx="90" ry="40" fill="none" stroke="#00B4D8" stroke-width="1" stroke-dasharray="4 4"/>
                <ellipse cx="150" cy="80" rx="60" ry="25" fill="#0A0F1C" stroke="rgba(255,255,255,0.1)"/>
                <text x="150" y="85" font-family="'Poppins', sans-serif" font-size="10" font-weight="700" fill="white" text-anchor="middle">STADIUM OS</text>
            </svg>
        `;

        card.innerHTML = `
            <div class="city-card-header">
                ${stadiumIllustration}
                <div class="city-country-badge">${stadium.flag} ${stadium.country}</div>
            </div>
            <div class="city-card-body" style="display:flex; flex-direction:column; justify-content:space-between; gap:12px; height: calc(100% - 160px);">
                <div class="city-title-row" style="margin:0;">
                    <div>
                        <h3 style="margin:0; font-size:16px;">${stadium.city}</h3>
                        <span class="stadium-name" style="font-size:12px; color:var(--text-secondary); font-weight:600; display:block; margin-top:2px;">${stadium.name}</span>
                    </div>
                </div>
                <div class="city-metrics" style="display:grid; grid-template-columns: 1fr 1fr; gap:8px 12px; margin:4px 0;">
                    <div class="city-metric">
                        <span style="font-size:9.5px; text-transform:uppercase; color:var(--text-tertiary);">👥 Capacity</span>
                        <strong style="font-size:12px; color:var(--text-primary); margin-top:1px;">${stadium.capacity}</strong>
                    </div>
                    <div class="city-metric">
                        <span style="font-size:9.5px; text-transform:uppercase; color:var(--text-tertiary);">⚽ Matches</span>
                        <strong style="font-size:12px; color:var(--text-primary); margin-top:1px;">${stadium.matches}</strong>
                    </div>
                    <div class="city-metric">
                        <span style="font-size:9.5px; text-transform:uppercase; color:var(--text-tertiary);">🌡️ Weather</span>
                        <strong style="font-size:12px; color:var(--text-primary); margin-top:1px;">${stadium.weather}</strong>
                    </div>
                    <div class="city-metric">
                        <span style="font-size:9.5px; text-transform:uppercase; color:var(--text-tertiary);">🚇 Transit</span>
                        <strong style="font-size:11px; color:var(--text-primary); margin-top:1px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${stadium.metro}">${stadium.metro.split(' ')[0]} Transit</strong>
                    </div>
                </div>
                <div class="city-actions" style="display:flex; gap:8px; margin-top:auto;">
                    <button class="btn btn-primary" onclick="selectAndExploreStadium('${stadium.id}')" style="flex:1; font-size:11px; padding:6px 10px; justify-content:center;">
                        🏟️ Explore
                    </button>
                    <button class="btn btn-secondary" onclick="selectAndNavigateToStadium('${stadium.id}')" style="flex:1; font-size:11px; padding:6px 10px; justify-content:center;">
                        🧭 Navigation
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function selectAndExploreStadium(stadiumId) {
    setActiveTab('stadium');
    setTimeout(() => {
        const selector = document.getElementById('stadiumDetailsSelector');
        if (selector) {
            selector.value = stadiumId;
            changeActiveStadium(stadiumId);
        }
    }, 450);
}

function selectAndNavigateToStadium(stadiumId) {
    setActiveTab('navigation');
    setTimeout(() => {
        const selector = document.getElementById('navStadiumSelector');
        if (selector) {
            selector.value = stadiumId;
            // Trigger map node change
            changeActiveNavStadium(stadiumId);
        }
    }, 450);
}

// ─── 12. VENUE DETAILS MODULE ───
function initStadiumDetails() {
    const selector = document.getElementById('stadiumDetailsSelector');
    if (selector) {
        selector.addEventListener('change', (e) => {
            changeActiveStadium(e.target.value);
        });
    }

    const tktBtn = document.getElementById('generateMockTicketBtn');
    if (tktBtn) {
        tktBtn.addEventListener('click', () => {
            const currentSelector = document.getElementById('stadiumDetailsSelector');
            const venue = appState.stadiums.find(s => s.id === currentSelector.value) || appState.stadiums[0];
            
            document.getElementById('ticketMatchTitle').textContent = "FIFA WORLD CUP 2026";
            document.getElementById('ticketStadiumName').textContent = venue.name;
            document.getElementById('ticketCityName').textContent = `${venue.city}, ${venue.country}`;
            document.getElementById('ticketSeat').textContent = "Gate B - Sec 104 - Row 12 - Seat 23";
            document.getElementById('ticketDate').textContent = "MATCH DAY LIVE";
            
            setActiveTab('profile');
            pushNotification('profile', 'Ticket Sync Complete', `Digital Ticket loaded for ${venue.name} in user profile.`, '🎫');
        });
    }
}

function populateStadiumSelector() {
    const detailsSelector = document.getElementById('stadiumDetailsSelector');
    const navSelector = document.getElementById('navStadiumSelector');
    
    const optionsHtml = appState.stadiums.map(s => `
        <option value="${s.id}">${s.flag} ${s.name} (${s.city})</option>
    `).join('');

    if (detailsSelector) {
        const currentVal = detailsSelector.value;
        detailsSelector.innerHTML = optionsHtml;
        if (currentVal && appState.stadiums.some(s => s.id === currentVal)) {
            detailsSelector.value = currentVal;
        } else {
            detailsSelector.value = 'mexicocity';
        }
    }
    if (navSelector) {
        const currentVal = navSelector.value;
        navSelector.innerHTML = optionsHtml;
        if (currentVal && appState.stadiums.some(s => s.id === currentVal)) {
            navSelector.value = currentVal;
        } else {
            navSelector.value = 'mexicocity';
        }
    }
}

function changeActiveStadium(stadiumId) {
    const venue = appState.stadiums.find(s => s.id === stadiumId);
    if (!venue) return;

    document.getElementById('detailsStadiumName').textContent = venue.name;
    document.getElementById('detailsStadiumLocation').textContent = `${venue.city}, ${venue.country}`;
    document.getElementById('detailsCapacity').textContent = venue.capacity;
    document.getElementById('detailsMatches').textContent = venue.matches;
    document.getElementById('detailsSecurity').textContent = venue.security;
    document.getElementById('detailsDesc').textContent = venue.description;
    
    document.getElementById('detailsAddress').textContent = venue.address;
    document.getElementById('detailsMetro').textContent = venue.metro;
    document.getElementById('detailsParking').textContent = venue.parking;
    document.getElementById('detailsA11y').textContent = venue.accessibility;
    document.getElementById('detailsRestaurants').textContent = venue.restaurants;
    document.getElementById('detailsHotels').textContent = venue.hotels;
    document.getElementById('detailsMedical').textContent = venue.medical;
    document.getElementById('detailsEmergency').textContent = venue.emergency;

    // Set matches table
    const table = document.getElementById('detailsMatchesTable');
    if (table) {
        table.innerHTML = `
            <thead>
                <tr style="border-bottom: 2px solid var(--border-subtle); color: var(--text-secondary); font-size: 11px; text-transform: uppercase;">
                    <th style="padding: 8px 4px; text-align: left;">Date</th>
                    <th style="padding: 8px 4px; text-align: left;">Match Description</th>
                    <th style="padding: 8px 4px; text-align: right;">Time (Local)</th>
                </tr>
            </thead>
            <tbody>
                ${venue.upcomingMatches.map(m => `
                    <tr style="border-bottom: 1px solid var(--border-subtle); font-size: 12.5px;">
                        <td style="padding: 8px 4px;"><strong>${m.date}</strong></td>
                        <td style="padding: 8px 4px;"><span class="badge-blue" style="font-size:10px; padding: 2px 6px; border-radius: 4px; background: rgba(26,60,143,0.06); color: var(--fifa-blue);">${m.teams}</span></td>
                        <td style="padding: 8px 4px; text-align: right; color: var(--text-secondary);">${m.time}</td>
                    </tr>
                `).join('')}
            </tbody>
        `;
    }

    init3DStadium();
}

// ─── 3D STADIUM WIREFRAME MATHEMATICS ENGINE ───
let stadium3DInterval = null;
function init3DStadium() {
    const canvas = document.getElementById('stadium3DCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Set dynamic size
    canvas.width = canvas.parentElement.clientWidth || 360;
    canvas.height = canvas.parentElement.clientHeight || 280;

    let points = [];
    let angleX = 0.5;
    let angleY = 0.5;
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    // Generate coordinates representing a layered stadium structure (elliptic ring)
    function generateStadiumPoints() {
        points = [];
        // Draw 3 tiers/levels of stadium structure
        for (let ring = 0; ring < 3; ring++) {
            const radiusX = 80 + ring * 25;
            const radiusZ = 50 + ring * 15;
            const y = -25 + ring * 20;

            for (let segment = 0; segment < 24; segment++) {
                const angle = (segment / 24) * Math.PI * 2;
                const x = radiusX * Math.cos(angle);
                const z = radiusZ * Math.sin(angle);
                points.push({ x, y, z, ring, segment });
            }
        }
    }
    generateStadiumPoints();

    // Project 3D points to 2D screen coordinate projection math
    function project(x, y, z) {
        // Rotate around Y
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        let x1 = x * cosY - z * sinY;
        let z1 = x * sinY + z * cosY;

        // Rotate around X
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);
        let y2 = y * cosX - z1 * sinX;
        let z2 = y * sinX + z1 * cosX;

        // Perspective scaling
        const dist = 280;
        const scale = dist / (dist + z2);
        const screenX = canvas.width / 2 + x1 * scale;
        const screenY = canvas.height / 2 + y2 * scale;
        
        return { x: screenX, y: screenY };
    }

    function renderFrame() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Dynamic color styles
        ctx.strokeStyle = document.body.classList.contains('dark-mode-active') ? 'rgba(0, 180, 216, 0.45)' : 'rgba(26, 60, 143, 0.35)';
        ctx.lineWidth = 1;

        // Project all vertices
        const projected = points.map(pt => project(pt.x, pt.y, pt.z));

        // Connect rings (circular connections)
        for (let ring = 0; ring < 3; ring++) {
            const startIdx = ring * 24;
            ctx.beginPath();
            ctx.moveTo(projected[startIdx].x, projected[startIdx].y);
            for (let s = 1; s < 24; s++) {
                ctx.lineTo(projected[startIdx + s].x, projected[startIdx + s].y);
            }
            ctx.closePath();
            ctx.stroke();
        }

        // Connect columns (vertical struts)
        ctx.strokeStyle = 'rgba(0, 180, 216, 0.2)';
        for (let s = 0; s < 24; s++) {
            ctx.beginPath();
            ctx.moveTo(projected[s].x, projected[s].y);
            ctx.lineTo(projected[s + 24].x, projected[s + 24].y);
            ctx.lineTo(projected[s + 48].x, projected[s + 48].y);
            ctx.stroke();
        }

        // Draw pitch outline on bottom layer center area
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.6)';
        ctx.lineWidth = 1.5;
        const pitchCorners = [
            project(-40, 15, -20),
            project(40, 15, -20),
            project(40, 15, 20),
            project(-40, 15, 20)
        ];
        ctx.beginPath();
        ctx.moveTo(pitchCorners[0].x, pitchCorners[0].y);
        pitchCorners.forEach(c => ctx.lineTo(c.x, c.y));
        ctx.closePath();
        ctx.stroke();

        // Draw HUD angle metrics overlay text
        ctx.fillStyle = document.body.classList.contains('dark-mode-active') ? '#64748B' : '#94A3B8';
        ctx.font = '9px monospace';
        ctx.fillText(`ROT_X: ${angleX.toFixed(2)} rad | ROT_Y: ${angleY.toFixed(2)} rad`, 16, 20);
        ctx.fillText('STADIUM WIREFRAME CORE PROJECTOR (Drag to Rotate)', 16, canvas.height - 12);
    }

    // Drag-rotation mouse binds
    canvas.addEventListener('mousedown', (e) => {
        isDragging = true;
        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
        canvas.style.cursor = 'grabbing';
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - prevMouseX;
        const deltaY = e.clientY - prevMouseY;
        
        angleY += deltaX * 0.007;
        angleX += deltaY * 0.007;

        prevMouseX = e.clientX;
        prevMouseY = e.clientY;
        renderFrame();
    });

    window.addEventListener('mouseup', () => {
        isDragging = false;
        canvas.style.cursor = 'grab';
    });

    // Auto rotate loop if not user dragging
    if (stadium3DInterval) clearInterval(stadium3DInterval);
    stadium3DInterval = setInterval(() => {
        if (!isDragging && appState.activeTab === 'stadium') {
            angleY += 0.004;
            renderFrame();
        }
    }, 30);

    renderFrame();
}

// ─── 13. DIGITAL VENUE TWIN MAP ───
function initDigitalMap() {
    const buttons = document.querySelectorAll('#panel-map .legend-btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            
            // Adjust styling to reflect toggled state
            if (btn.classList.contains('active')) {
                btn.style.background = 'rgba(26,60,143,0.08)';
                btn.style.opacity = '1';
            } else {
                btn.style.background = 'rgba(15,23,42,0.01)';
                btn.style.opacity = '0.5';
            }
            
            const activeFilters = [];
            buttons.forEach(b => {
                if (b.classList.contains('active')) {
                    activeFilters.push(b.dataset.mapFilter);
                }
            });
            
            renderMapMarkers(activeFilters);
        });
    });
    
    // Initial render with all filters active
    renderMapMarkers(['transit', 'facility', 'security']);
}

function renderMapMarkers(activeFilters = ['transit', 'facility', 'security']) {
    const svgOverlay = document.getElementById('digitalMapMarkersGroup');
    if (!svgOverlay) return;
    
    svgOverlay.innerHTML = '';

    const currentSelector = document.getElementById('stadiumDetailsSelector');
    const venueId = currentSelector ? currentSelector.value : 'mexicocity';
    const venue = appState.stadiums.find(s => s.id === venueId) || appState.stadiums[0];
    
    // Fallback nodes if not defined for stadium
    let nodes = venue.layoutData && venue.layoutData.nodes ? venue.layoutData.nodes : [];
    if (nodes.length === 0) {
        const fallbackAzteca = appState.stadiums.find(s => s.id === 'mexicocity');
        nodes = fallbackAzteca.layoutData.nodes;
    }

    nodes.forEach(node => {
        let filterType = node.type;
        if (filterType === 'entrance') filterType = 'transit';
        
        if (!activeFilters.includes(filterType)) return;

        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        group.setAttribute('class', 'map-node');
        group.setAttribute('style', 'cursor: pointer;');

        let circleColor = 'var(--fifa-blue)';
        if (node.type === 'entrance') circleColor = 'var(--emerald)';
        if (node.type === 'security') circleColor = '#EF4444';
        if (node.type === 'facility') circleColor = 'var(--electric-cyan)';

        // Pulse ring using animated SVG tag
        const pulse = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        pulse.setAttribute('cx', node.x);
        pulse.setAttribute('cy', node.y);
        pulse.setAttribute('r', 12);
        pulse.setAttribute('fill', 'none');
        pulse.setAttribute('stroke', circleColor);
        pulse.setAttribute('stroke-width', 1.5);
        pulse.setAttribute('opacity', 0.5);
        
        const animR = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
        animR.setAttribute('attributeName', 'r');
        animR.setAttribute('values', '8;18;8');
        animR.setAttribute('dur', '2.5s');
        animR.setAttribute('repeatCount', 'indefinite');
        pulse.appendChild(animR);

        const animO = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
        animO.setAttribute('attributeName', 'opacity');
        animO.setAttribute('values', '0.6;0;0.6');
        animO.setAttribute('dur', '2.5s');
        animO.setAttribute('repeatCount', 'indefinite');
        pulse.appendChild(animO);

        // Marker dot
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', node.x);
        circle.setAttribute('cy', node.y);
        circle.setAttribute('r', 7);
        circle.setAttribute('fill', circleColor);
        circle.setAttribute('stroke', '#FFFFFF');
        circle.setAttribute('stroke-width', 1.5);

        // Icon text
        const symbolText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        symbolText.setAttribute('x', node.x);
        symbolText.setAttribute('y', node.y + 3);
        symbolText.setAttribute('text-anchor', 'middle');
        symbolText.setAttribute('font-family', 'sans-serif');
        symbolText.setAttribute('font-size', '8px');
        symbolText.setAttribute('fill', '#FFFFFF');
        symbolText.textContent = node.icon || '📍';

        group.appendChild(pulse);
        group.appendChild(circle);
        group.appendChild(symbolText);

        group.addEventListener('mouseenter', () => {
            circle.setAttribute('r', 9);
            pulse.setAttribute('stroke-width', 2.5);
        });
        group.addEventListener('mouseleave', () => {
            circle.setAttribute('r', 7);
            pulse.setAttribute('stroke-width', 1.5);
        });

        group.addEventListener('click', () => {
            displayMapNodeInspector(node);
        });

        svgOverlay.appendChild(group);
    });
}

function displayMapNodeInspector(node) {
    const card = document.getElementById('mapInspectorCard');
    if (!card) return;

    card.style.display = 'block';

    document.getElementById('inspectIcon').textContent = node.icon || '📍';
    document.getElementById('inspectTitle').textContent = node.label;
    
    const statusChip = document.getElementById('inspectStatus');
    let randStatus = 'Optimal';
    let randColor = 'var(--emerald)';
    let randBg = 'rgba(16,185,129,0.1)';
    
    if (node.type === 'security') {
        randStatus = 'Maximum Alert';
        randColor = '#EF4444';
        randBg = 'rgba(239,68,68,0.1)';
    } else if (node.type === 'facility' && node.label.includes('Restroom')) {
        randStatus = '2m Wait Queue';
        randColor = 'var(--electric-cyan)';
        randBg = 'rgba(0,180,216,0.1)';
    } else if (node.type === 'facility' && node.label.includes('Food')) {
        randStatus = '4m Wait Queue';
        randColor = '#F59E0B';
        randBg = 'rgba(245,158,11,0.1)';
    }

    statusChip.textContent = randStatus;
    statusChip.style.color = randColor;
    statusChip.style.background = randBg;

    document.getElementById('inspectDesc').textContent = `Operating inside stadium coordinates (X: ${node.x}, Y: ${node.y}). Monitored by real-time telemetry sensors and connected to central Command Intelligence.`;
    
    const routeBtn = document.getElementById('inspectRouteBtn');
    if (routeBtn) {
        routeBtn.onclick = null;
        routeBtn.onclick = () => {
            setActiveTab('navigation');
            setTimeout(() => {
                const destInput = document.getElementById('navDestInput');
                if (destInput) {
                    destInput.value = node.label;
                    calculateMapRoute();
                }
            }, 450);
        };
    }
}

// ─── 14. NEURAL BRAIN CONNECTOME ───
function initBrainConnectome() {
    initBrainSVG();
}

function initBrainSVG() {
    const svg = document.getElementById('brainNetworkSVG');
    const connectionsGroup = document.getElementById('brainNetworkConnections');
    const nodesGroup = document.getElementById('brainNetworkNodes');
    if (!svg || !connectionsGroup || !nodesGroup) return;

    connectionsGroup.innerHTML = '';
    nodesGroup.innerHTML = '';

    const center = { label: 'AI Stadium Brain', x: 250, y: 175, isCore: true };
    const modules = [
        { id: 'voice', label: 'Voice AI', engine: 'Gemini Pro Speech', reqs: '12 req/s', desc: 'Natural language speech synthesis and multilingual intent parsing.' },
        { id: 'navigation', label: 'Navigation AI', engine: 'A* Spatial Planner', reqs: '42 req/s', desc: 'Real-time vector seat routing and wheelchair-accessible pathfinding.' },
        { id: 'vision', label: 'Vision AI', engine: 'TensorFlow Crowd CNN', reqs: '1,240 cams', desc: 'Computer vision scanning for missing dependents and safety incident detection.' },
        { id: 'crowd', label: 'Crowd AI', engine: 'Egress Predictor LSTM', reqs: '98% accuracy', desc: 'Egress bottle-neck forecasts, gate wait-time estimation, and alternative routing.' },
        { id: 'emergency', label: 'Emergency AI', engine: 'OS-Rescue Orchestrator', reqs: '0.4s lat', desc: 'SOS coordinates triangulation, fire alerts, and automated marshal dispatch.' },
        { id: 'transport', label: 'Transport AI', engine: 'Mi Transit Live Feed', reqs: 'Real-time sync', desc: 'Live Metro timers, parking space updates, and shuttle arrival trackers.' },
        { id: 'translation', label: 'Translation AI', engine: 'Universal Translate', reqs: '6 languages', desc: 'Subsecond translation for Arabic, Tamil, Hindi, French, Spanish, and English.' },
        { id: 'analytics', label: 'Analytics AI', engine: 'Enterprise BI Engine', reqs: '150 ms query', desc: 'Hourly spectator attendance telemetry and sustainability eco-performance analytics.' },
        { id: 'prediction', label: 'Prediction AI', engine: 'Match Simulator Pro', reqs: 'Real-time telemetry', desc: 'Possession stats, player coordinates heatmap generation, and expected goals (xG).' }
    ];

    const nodes = [center];
    modules.forEach((mod, i) => {
        const angle = i * ((2 * Math.PI) / 9);
        const x = 250 + 115 * Math.cos(angle);
        const y = 175 + 115 * Math.sin(angle);
        nodes.push({ ...mod, x, y, isCore: false });
    });

    // Draw connecting lines with animated dashes representing flowing signals
    nodes.forEach(node => {
        if (node.isCore) return;
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', 250);
        line.setAttribute('y1', 175);
        line.setAttribute('x2', node.x);
        line.setAttribute('y2', node.y);
        line.setAttribute('stroke', 'rgba(26, 60, 143, 0.4)');
        line.setAttribute('stroke-width', '1.5');
        line.setAttribute('stroke-dasharray', '5 5');
        
        const animate = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
        animate.setAttribute('attributeName', 'stroke-dashoffset');
        animate.setAttribute('values', '0;-20');
        animate.setAttribute('dur', '1.5s');
        animate.setAttribute('repeatCount', 'indefinite');
        line.appendChild(animate);
        
        connectionsGroup.appendChild(line);
    });

    // Draw nodes
    nodes.forEach(node => {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');

        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', node.x);
        circle.setAttribute('cy', node.y);
        circle.setAttribute('r', node.isCore ? 30 : 15);
        circle.setAttribute('fill', node.isCore ? 'var(--fifa-blue)' : 'var(--bg-white)');
        circle.setAttribute('stroke', node.isCore ? 'var(--electric-cyan)' : 'var(--border-subtle)');
        circle.setAttribute('stroke-width', 2);
        
        if (node.isCore) {
            circle.setAttribute('filter', 'url(#brainGlow)');
            
            const animateGlow = document.createElementNS('http://www.w3.org/2000/svg', 'animate');
            animateGlow.setAttribute('attributeName', 'stroke-width');
            animateGlow.setAttribute('values', '2;4;2');
            animateGlow.setAttribute('dur', '3s');
            animateGlow.setAttribute('repeatCount', 'indefinite');
            circle.appendChild(animateGlow);
        }

        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', node.x);
        text.setAttribute('y', node.y + (node.isCore ? 4 : 3));
        text.setAttribute('text-anchor', 'middle');
        text.setAttribute('font-family', 'var(--font-primary)');
        text.setAttribute('font-weight', '700');
        text.setAttribute('font-size', node.isCore ? '9px' : '9px');
        text.setAttribute('fill', node.isCore ? '#FFFFFF' : 'var(--text-primary)');
        
        // Simple label representing the module (first letter or initials)
        text.textContent = node.isCore ? 'BRAIN' : node.label.split(' ')[0][0];

        group.appendChild(circle);
        group.appendChild(text);

        // Hover effect
        group.addEventListener('mouseenter', () => {
            circle.setAttribute('stroke', 'var(--electric-cyan)');
            circle.setAttribute('stroke-width', node.isCore ? 4 : 2.5);
        });
        group.addEventListener('mouseleave', () => {
            circle.setAttribute('stroke', node.isCore ? 'var(--electric-cyan)' : 'var(--border-subtle)');
            circle.setAttribute('stroke-width', 2);
        });

        // Click handler to inspect details
        group.addEventListener('click', () => {
            displayBrainNodeInspector(node);
        });

        nodesGroup.appendChild(group);
    });
}

function displayBrainNodeInspector(node) {
    const title = document.getElementById('brainNodeTitle');
    const desc = document.getElementById('brainNodeDesc');
    const metricsDiv = document.getElementById('brainNodeMetrics');
    const reqCount = document.getElementById('brainNodeReqCount');
    const engine = document.getElementById('brainNodeEngine');

    if (!title || !desc || !metricsDiv || !reqCount || !engine) return;

    if (node.isCore) {
        title.textContent = "AI Stadium Brain (Central Core)";
        desc.textContent = "Central cognitive coordinator routing real-time telemetry inputs and distributing instructions across peripheral AI layers. Running Gemini 3.5 Flash Model pipelines.";
        metricsDiv.style.display = 'block';
        reqCount.textContent = "9 Active Systems";
        engine.textContent = "Gemini 3.5 Flash Core";
    } else {
        title.textContent = `${node.label} Module`;
        desc.textContent = node.desc;
        metricsDiv.style.display = 'block';
        reqCount.textContent = node.reqs;
        engine.textContent = node.engine;
    }
}

// ─── 15. DYNAMIC SOCCER PITCH HEATMAP ───
let heatmapInterval = null;
let commentaryInterval = null;

function initMatchCompanion() {
    initPitchHeatmap();

    // Player selector for heatmap
    const playerSelect = document.getElementById('matchPlayerSelect');
    if (playerSelect) {
        playerSelect.addEventListener('change', () => {
            initPitchHeatmap();
        });
    }

    // Commentary toggle for voice
    const commentaryToggle = document.getElementById('matchCommentaryToggle');
    if (commentaryToggle) {
        commentaryToggle.addEventListener('change', (e) => {
            if (e.target.checked) {
                startLiveCommentary();
            } else {
                stopLiveCommentary();
            }
        });
    }

    // Start auto-commentary ticker
    startLiveCommentary();
}

function initPitchHeatmap() {
    const canvas = document.getElementById('pitchHeatmapCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.parentElement.clientWidth || 300;
    canvas.height = canvas.parentElement.clientHeight || 180;

    const playerSelect = document.getElementById('matchPlayerSelect');
    const selectedPlayer = playerSelect ? playerSelect.value : 'messi';

    // Different heatmap profiles per player
    const playerHeatmaps = {
        messi: [
            { x: 220, y: 90, val: 0.95 },
            { x: 180, y: 60, val: 0.8 },
            { x: 240, y: 70, val: 0.7 },
            { x: 150, y: 110, val: 0.55 }
        ],
        mbappe: [
            { x: 80, y: 50, val: 0.9 },
            { x: 60, y: 90, val: 0.85 },
            { x: 120, y: 70, val: 0.65 },
            { x: 100, y: 130, val: 0.5 }
        ]
    };

    let spots = playerHeatmaps[selectedPlayer] || playerHeatmaps.messi;
    const teamColor = selectedPlayer === 'messi' ? '75, 130, 255' : '239, 68, 68';

    function drawHeatmap() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Draw soccer pitch lines
        ctx.strokeStyle = 'rgba(255,255,255,0.15)';
        ctx.lineWidth = 1;
        ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);
        ctx.strokeRect(10, canvas.height / 2 - 35, 20, 70);
        ctx.strokeRect(canvas.width - 30, canvas.height / 2 - 35, 20, 70);
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2, 25, 0, Math.PI * 2);
        ctx.moveTo(canvas.width / 2, 10);
        ctx.lineTo(canvas.width / 2, canvas.height - 10);
        ctx.stroke();

        // Ripple overlay spots using radial gradients
        spots.forEach(spot => {
            const radGrad = ctx.createRadialGradient(spot.x, spot.y, 2, spot.x, spot.y, 35);
            radGrad.addColorStop(0, `rgba(${teamColor}, ${spot.val})`);
            radGrad.addColorStop(0.3, `rgba(${teamColor}, ${spot.val * 0.4})`);
            radGrad.addColorStop(1, `rgba(${teamColor}, 0)`);
            
            ctx.fillStyle = radGrad;
            ctx.beginPath();
            ctx.arc(spot.x, spot.y, 35, 0, Math.PI * 2);
            ctx.fill();

            // Ripple motion math
            spot.val += Math.sin(Date.now() * 0.005 + spot.x) * 0.006;
            spot.val = Math.max(0.3, Math.min(1.0, spot.val));
        });

        heatmapInterval = requestAnimationFrame(drawHeatmap);
    }
    
    if (heatmapInterval) cancelAnimationFrame(heatmapInterval);
    drawHeatmap();
}

function startLiveCommentary() {
    const stream = document.getElementById('matchCommentaryStream');
    if (!stream) return;

    const commentaryData = [
        { min: 39, text: "Ángel Di María breaks past Koundé on the right flank — dangerous position developing!" },
        { min: 40, text: "France scrambling to reorganise. Griezmann drops deep to collect the ball under pressure." },
        { min: 41, text: "Argentina pressing high. The energy in the stadium is absolutely electric tonight." },
        { min: 42, text: "Foul committed by Upamecano. Free kick to Argentina from 25 yards. Messi standing over it." },
        { min: 43, text: "Messi curls the free kick just over the bar. So close! The crowd gasps." },
        { min: 44, text: "France building from the back now. Tchouaméni sprays it wide left to Hernández." },
        { min: 45, text: "⏱️ The referee signals two minutes of added time before the break." }
    ];

    let commentIdx = 0;

    if (commentaryInterval) clearInterval(commentaryInterval);
    commentaryInterval = setInterval(() => {
        if (appState.activeTab !== 'match') return;
        if (commentIdx >= commentaryData.length) commentIdx = 0;

        const entry = commentaryData[commentIdx];
        const div = document.createElement('div');
        div.className = 'comment-item';
        div.style.cssText = 'background:rgba(26,60,143,0.03); border-left:3px solid var(--fifa-blue); padding:8px 12px; border-radius:0 6px 6px 0; opacity:0; transition:opacity 0.4s ease;';
        div.innerHTML = `🎙️ <b>[${entry.min}']</b> ${entry.text}`;
        stream.appendChild(div);
        
        requestAnimationFrame(() => div.style.opacity = '1');
        stream.scrollTop = stream.scrollHeight;

        // Speak if voice toggle is active
        const toggle = document.getElementById('matchCommentaryToggle');
        if (toggle && toggle.checked) {
            speakVoiceReply(entry.text);
        }

        commentIdx++;
    }, 8000);
}

function stopLiveCommentary() {
    if (commentaryInterval) {
        clearInterval(commentaryInterval);
        commentaryInterval = null;
    }
}

// ─── 16. SURVEILLANCE COMPUTER VISION INCIDENT SCANNER ───
function initIncidentReporter() {
    const uploadDrag = document.getElementById('incidentUploadDragZone');
    const fileInput = document.getElementById('incidentFileInput');
    const visualCard = document.getElementById('reporterVisualCard');

    uploadDrag.addEventListener('click', () => fileInput.click());
    
    uploadDrag.addEventListener('dragover', (e) => {
        e.preventDefault();
        uploadDrag.style.background = 'rgba(26,60,143,0.05)';
    });

    uploadDrag.addEventListener('dragleave', () => {
        uploadDrag.style.background = 'rgba(15,23,42,0.01)';
    });

    uploadDrag.addEventListener('drop', (e) => {
        e.preventDefault();
        uploadDrag.style.background = 'rgba(15,23,42,0.01)';
        if (e.dataTransfer.files.length > 0) {
            triggerSurveillanceScanner('water');
        }
    });

    // Pattern buttons
    document.querySelectorAll('#panel-reporter .pattern-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            triggerSurveillanceScanner(btn.dataset.pattern);
        });
    });

    // Dispatch button
    document.getElementById('reporterSubmitAlertBtn').addEventListener('click', () => {
        const clsName = document.getElementById('detectClass').textContent;
        const score = document.getElementById('detectPriority').textContent;
        pushIncident('Surveillance Alert', `AI flagged ${clsName} anomaly in camera feeds.`, 'high');
        pushNotification('security', 'Incident Log Dispatch', `AI Surveillance Ticket for ${clsName} dispatched to operators.`, '👮');
        alert('✓ Command Center Dispatched: Incident logged into real-time queue.');
    });
}

function triggerSurveillanceScanner(patternId) {
    const visualCard = document.getElementById('reporterVisualCard');
    visualCard.style.display = 'block';

    const canvas = document.getElementById('incidentDetectionCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth || 320;
    canvas.height = canvas.parentElement.clientHeight || 240;

    let detectData = {
        water: { cls: 'Water Leakage', priority: '8.4 / 10', action: 'Dispatched Plumber', x: 80, y: 70, w: 90, h: 80 },
        medical: { cls: 'Spectator Fainting', priority: '9.2 / 10', action: 'Dispatched Emergency EMT', x: 120, y: 90, w: 80, h: 100 },
        broken: { cls: 'Broken Barrier', priority: '7.1 / 10', action: 'Dispatched Maintenence crew', x: 50, y: 60, w: 140, h: 110 }
    };

    const target = detectData[patternId] || detectData.water;

    document.getElementById('detectClass').textContent = target.cls;
    document.getElementById('detectPriority').textContent = target.priority;
    document.getElementById('detectAction').textContent = target.action;

    // Simulate scanning draw on surveillance frame
    let frame = 0;
    function animateScan() {
        if (frame > 25) {
            // Draw finalized box
            ctx.clearRect(0,0, canvas.width, canvas.height);
            // Draw camera HUD grid
            ctx.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx.lineWidth = 1;
            ctx.strokeRect(10, 10, canvas.width-20, canvas.height-20);
            
            // Draw Bounding Anomaly Box
            ctx.strokeStyle = '#EF4444';
            ctx.lineWidth = 2.5;
            ctx.strokeRect(target.x, target.y, target.w, target.h);
            
            ctx.fillStyle = '#EF4444';
            ctx.font = '10px monospace';
            ctx.fillText(`AI: ${target.cls} (${target.priority})`, target.x, target.y - 6);
            return;
        }

        ctx.clearRect(0,0, canvas.width, canvas.height);
        
        // Draw HUD lines
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.beginPath();
        ctx.moveTo(0, (canvas.height / 25) * frame);
        ctx.lineTo(canvas.width, (canvas.height / 25) * frame);
        ctx.stroke();

        ctx.strokeStyle = 'var(--electric-cyan)';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(20, 20, canvas.width-40, canvas.height-40);

        frame++;
        requestAnimationFrame(animateScan);
    }
    animateScan();
}

// ─── 17. AI SUSTAINABILITY ───
function initSustainability() {
    const reportBtn = document.getElementById('generateEcoReportBtn');
    const reportOut = document.getElementById('ecoReportOutput');

    reportBtn.addEventListener('click', () => {
        reportOut.style.display = 'block';
        reportOut.innerHTML = `
            <strong>Stadium Sustainability Report:</strong><br>
            • Peak solar power production reached <b>1,420 kW</b>.<br>
            • HVAC grid automated cycling resulted in a <b>14% energy load reduction</b>.<br>
            • Carbon Offsets saved: <b>14.2 Tons CO₂</b>.<br>
            • Reclaimed rain water volume: <b>72,500 Liters</b>.<br>
            <span style="color:var(--emerald)">✓ Eco-A Class Certification Standard met.</span>
        `;
        pushNotification('sustainability', 'Sustainability Report', 'System generated eco sustainability telemetry diagnostic log.', '🍃');
    });
}

// ─── 18. PREMIUM THEME SWITCHER (DARK MODE) ───
function initThemeToggle() {
    const toggleBtn = document.getElementById('themeToggleBtn');
    if (!toggleBtn) return;

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode-active');
        const isActive = document.body.classList.contains('dark-mode-active');
        
        // Update SVG icon representation
        if (isActive) {
            toggleBtn.innerHTML = `
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="5"></circle>
                    <line x1="12" y1="1" x2="12" y2="3"></line>
                    <line x1="12" y1="21" x2="12" y2="23"></line>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                    <line x1="1" y1="12" x2="3" y2="12"></line>
                    <line x1="21" y1="12" x2="23" y2="12"></line>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                </svg>
            `;
            pushNotification('profile', 'Dark Console Enabled', 'Premium dark interface activated.', '🌙');
        } else {
            toggleBtn.innerHTML = `
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                </svg>
            `;
            pushNotification('profile', 'Light Console Enabled', 'Premium light interface activated.', '☀️');
        }

        // Re-render components to match colors
        if (appState.activeTab === 'stadium') init3DStadium();
        if (appState.activeTab === 'map') renderMapMarkers();
        if (appState.activeTab === 'brain') initBrainSVG();
    });
}

// ─── 19. GLOBAL COMMAND PALETTE (⌘K / Ctrl+K) ───
function initCommandPalette() {
    const modal = document.getElementById('commandPaletteModal');
    const input = document.getElementById('paletteSearchInput');
    const list = document.getElementById('paletteResultsList');

    if (!modal) return;

    // Trigger keybind overlay listener
    window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            toggleCommandPalette(true);
        }
        if (e.key === 'Escape') {
            toggleCommandPalette(false);
        }
    });

    // Close when clicking backdrop
    modal.addEventListener('click', (e) => {
        if (e.target === modal) toggleCommandPalette(false);
    });

    input.addEventListener('input', () => {
        filterCommandPaletteItems(input.value);
    });
}

function toggleCommandPalette(show) {
    const modal = document.getElementById('commandPaletteModal');
    const input = document.getElementById('paletteSearchInput');
    if (!modal) return;

    if (show) {
        modal.style.display = 'flex';
        input.value = '';
        filterCommandPaletteItems('');
        setTimeout(() => input.focus(), 50);
    } else {
        modal.style.display = 'none';
    }
}

function filterCommandPaletteItems(query) {
    const list = document.getElementById('paletteResultsList');
    if (!list) return;
    list.innerHTML = '';

    const items = [
        { label: 'Go to Host Cities Hub', desc: 'Overview of 16 Host Venues', tab: 'cities', icon: '🏙️' },
        { label: 'View 3D Stadium Projector', desc: 'Interact with mathematical canvas model', tab: 'stadium', icon: '🏟️' },
        { label: 'Show Live Telemetry Map', desc: 'Twin blueprint markers and indicators', tab: 'map', icon: '🗺️' },
        { label: 'Activate Voice Copilot', desc: 'Speech assistant listening terminal', tab: 'voice', icon: '🎙️' },
        { label: 'Indoor Seat Navigation route', desc: 'Calculated directions steps breakdown', tab: 'navigation', icon: '🧭' },
        { label: 'Evacuate Stadium (SOS Control)', desc: 'Smart emergency countdown trigger', tab: 'emergency', icon: '🚨' },
        { label: 'Enable Dark Mode / Console', desc: 'Switch variable styling layers', action: 'toggle-theme', icon: '🌙' },
        { label: 'Open Accessibility Assist', desc: 'Large font filters & screen readers', tab: 'accessibility', icon: '♿' },
        { label: 'Check Metro Train Times', desc: 'Smart transportation countdown logs', tab: 'transport', icon: '🚇' },
        { label: 'AI Incident Surveillance', desc: 'Run computer vision scanner patterns', tab: 'reporter', icon: '📸' }
    ];

    const filtered = items.filter(item => {
        return item.label.toLowerCase().includes(query.toLowerCase()) || 
               item.desc.toLowerCase().includes(query.toLowerCase());
    });

    if (filtered.length === 0) {
        list.innerHTML = `<div style="padding:16px 20px; font-size:13px; color:var(--text-secondary); text-align:center;">No operations matches found.</div>`;
        return;
    }

    filtered.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'palette-result-item';
        if (index === 0) div.classList.add('selected');

        div.innerHTML = `
            <span style="font-size:16px;">${item.icon}</span>
            <div>
                <strong>${item.label}</strong>
                <div style="font-size:11px; color:var(--text-tertiary); margin-top:2px;">${item.desc}</div>
            </div>
            <span class="shortcut-badge">⏎ Go</span>
        `;

        div.addEventListener('click', () => {
            toggleCommandPalette(false);
            if (item.tab) {
                setActiveTab(item.tab);
            } else if (item.action === 'toggle-theme') {
                const themeBtn = document.getElementById('themeToggleBtn');
                if (themeBtn) themeBtn.click();
            }
        });

        list.appendChild(div);
    });
}

function startRadarSweep() {
    const sweep = document.getElementById('radarSweepLine');
    if (sweep) {
        sweep.style.animation = 'radarSweep 4s linear infinite';
    }
}

// ─── 20. FAMILY GUARDIAN MODULE ───
let childPulseInterval = null;

function initFamilyGuardian() {
    // Start radar sweep animation
    startRadarSweep();

    // Family SOS Button
    const familySOSBtn = document.getElementById('familyAlertSOSBtn');
    if (familySOSBtn) {
        familySOSBtn.addEventListener('click', () => {
            pushNotification('security', '🚨 Family SOS Broadcast', 'Emergency alert broadcasted to all linked family members. Nearby security marshals notified.', '🚨');
            pushIncident('Family SOS', 'Family group emergency alert triggered from spectator device.', 'high');
            familySOSBtn.textContent = '✓ Alert Sent';
            familySOSBtn.style.background = 'var(--emerald)';
            familySOSBtn.style.borderColor = 'var(--emerald)';
            setTimeout(() => {
                familySOSBtn.textContent = '🚨 Broadcast SOS to Family';
                familySOSBtn.style.background = '#EF4444';
                familySOSBtn.style.borderColor = '#EF4444';
            }, 4000);
        });
    }

    // Missing person scan button
    const scanBtn = document.getElementById('simulateMissingScanBtn');
    if (scanBtn) {
        scanBtn.addEventListener('click', () => {
            runMissingScan();
        });
    }

    // Animate child marker pulse
    const childPoint = document.getElementById('childRadarPoint');
    if (childPoint) {
        let baseR = 5;
        let growing = true;
        childPulseInterval = setInterval(() => {
            if (appState.activeTab !== 'family') return;
            if (growing) {
                baseR += 0.3;
                if (baseR >= 8) growing = false;
            } else {
                baseR -= 0.3;
                if (baseR <= 5) growing = true;
            }
            childPoint.setAttribute('r', baseR);
        }, 80);
    }
}

function runMissingScan() {
    const resultDiv = document.getElementById('missingScanResult');
    const scanBtn = document.getElementById('simulateMissingScanBtn');
    if (!resultDiv || !scanBtn) return;

    scanBtn.disabled = true;
    scanBtn.textContent = '⏳ Scanning 1,240 camera feeds…';

    resultDiv.style.display = 'block';
    resultDiv.innerHTML = `
        <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
            <div class="scanning-dot" style="width:10px; height:10px; border-radius:50%; background:var(--electric-cyan); animation:pulse 1s infinite;"></div>
            <span style="font-size:12px; color:var(--text-secondary);">AI Vision scanning in progress…</span>
        </div>
        <div style="font-size:11px; color:var(--text-tertiary);">Processing sector feeds: 0 / 1,240</div>
    `;

    let scanCount = 0;
    const scanInterval = setInterval(() => {
        scanCount += Math.floor(Math.random() * 80) + 40;
        if (scanCount >= 1240) {
            scanCount = 1240;
            clearInterval(scanInterval);

            resultDiv.innerHTML = `
                <div style="border-left:3px solid var(--emerald); padding-left:12px;">
                    <h4 style="margin:0 0 6px; font-size:13px; color:var(--emerald); font-family:var(--font-primary);">✓ Dependent Located</h4>
                    <p style="font-size:12px; margin:0 0 8px; line-height:1.4; color:var(--text-secondary);">
                        <b>Emma</b> detected at <b>Section 112, Row F, Seat 8</b> via Camera Feed CAM-0847 (East Concourse Level 2). 
                        Confidence: <b>97.4%</b> facial recognition match.
                    </p>
                    <p style="font-size:11px; margin:0; color:var(--text-tertiary);">Timestamp: ${new Date().toLocaleTimeString()} | Feed: CAM-0847 | Sector: East-L2</p>
                </div>
            `;

            scanBtn.disabled = false;
            scanBtn.textContent = '🔍 Run Surveillance Scanner';

            pushNotification('security', 'Dependent Located', 'AI Vision located Emma at Section 112 via Camera CAM-0847 with 97.4% confidence.', '📸');
        } else {
            resultDiv.querySelector('div:last-child').textContent = `Processing sector feeds: ${scanCount} / 1,240`;
        }
    }, 200);
}

// ─── 21. LIVE CROWD AI MODULE ───
let crowdAnimInterval = null;

function initCrowdAI() {
    // Animate gate load bars
    animateGateLoads();

    // Fluctuate crowd prediction SVG data points
    crowdAnimInterval = setInterval(() => {
        if (appState.activeTab !== 'crowd') return;
        animateGateLoads();
    }, 5000);
}

function animateGateLoads() {
    const gateRows = document.querySelectorAll('#panel-crowd .gate-status-row');
    if (!gateRows.length) return;

    const gateData = [
        { load: 85 + Math.floor(Math.random() * 10), status: 'Overloaded', color: '#EF4444', wait: Math.floor(Math.random() * 6) + 14 },
        { load: 20 + Math.floor(Math.random() * 15), status: 'Optimal', color: 'var(--emerald)', wait: Math.floor(Math.random() * 3) + 1 },
        { load: 45 + Math.floor(Math.random() * 20), status: 'Moderate', color: '#F59E0B', wait: Math.floor(Math.random() * 5) + 5 }
    ];

    gateRows.forEach((row, idx) => {
        const data = gateData[idx];
        if (!data) return;

        const fillBar = row.querySelector('.progress-bar-fill');
        const badge = row.querySelector('.load-badge');
        const timeSpan = row.querySelector('.wait-time-indicator .time');

        if (fillBar) {
            fillBar.style.width = `${data.load}%`;
            fillBar.style.background = data.color;
            fillBar.style.transition = 'width 1s ease';
        }
        if (badge) badge.textContent = data.status;
        if (timeSpan) timeSpan.textContent = `${data.wait} mins wait`;
    });
}

// ─── 22. ENHANCED SMART TRANSPORT ───
function enhanceTransportTimers() {
    // Replace the 60-second interval with a faster-ticking countdown
    if (transportTimerInterval) clearInterval(transportTimerInterval);
    
    transportTimerInterval = setInterval(() => {
        if (appState.activeTab !== 'transport') return;
        
        document.querySelectorAll('.countdown-timers').forEach(group => {
            const primaryTimer = group.querySelector('.timer:first-child');
            if (!primaryTimer) return;
            let curVal = parseInt(primaryTimer.textContent);
            if (isNaN(curVal)) curVal = 3;
            
            if (curVal > 1) {
                primaryTimer.textContent = `${curVal - 1} min`;
            } else {
                // Reset to random interval between 2-6 minutes
                primaryTimer.textContent = `${Math.floor(Math.random() * 4) + 2} min`;
                pushNotification('transport', 'Metro Departed', 'Train has departed the station. Next arrival countdown started.', '🚇');
            }
        });
    }, 10000); // Tick every 10 seconds for more visible effect
}
