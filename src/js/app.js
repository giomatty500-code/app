// ===== F1 HUB APPLICATION =====

// Team colors mapping
const teamColors = {
  'Red Bull Racing': '#3671C6',
  'Ferrari': '#DC0000',
  'Mercedes': '#27F4D2',
  'McLaren': '#FF8000',
  'Aston Martin': '#229971',
  'Alpine': '#FF87BC',
  'Williams': '#64C4FF',
  'RB': '#6692FF',
  'Kick Sauber': '#52E252',
  'Haas': '#B6BABD'
};

// Drivers data
const drivers = [
  { position: 1, name: 'Max Verstappen', team: 'Red Bull Racing', country: '🇳🇱', points: 161, wins: 5, podiums: 6 },
  { position: 2, name: 'Charles Leclerc', team: 'Ferrari', country: '🇲🇨', points: 116, wins: 1, podiums: 4 },
  { position: 3, name: 'Carlos Sainz', team: 'Ferrari', country: '🇪🇸', points: 108, wins: 0, podiums: 4 },
  { position: 4, name: 'Lando Norris', team: 'McLaren', country: '🇬🇧', points: 96, wins: 0, podiums: 3 },
  { position: 5, name: 'Sergio Pérez', team: 'Red Bull Racing', country: '🇲🇽', points: 85, wins: 0, podiums: 2 },
  { position: 6, name: 'Oscar Piastri', team: 'McLaren', country: '🇦🇺', points: 74, wins: 0, podiums: 2 },
  { position: 7, name: 'Lewis Hamilton', team: 'Ferrari', country: '🇬🇧', points: 68, wins: 0, podiums: 2 },
  { position: 8, name: 'George Russell', team: 'Mercedes', country: '🇬🇧', points: 62, wins: 0, podiums: 1 },
  { position: 9, name: 'Fernando Alonso', team: 'Aston Martin', country: '🇪🇸', points: 41, wins: 0, podiums: 1 },
  { position: 10, name: 'Andrea Kimi Antonelli', team: 'Mercedes', country: '🇮🇹', points: 35, wins: 0, podiums: 0 },
  { position: 11, name: 'Lance Stroll', team: 'Aston Martin', country: '🇨🇦', points: 24, wins: 0, podiums: 0 },
  { position: 12, name: 'Pierre Gasly', team: 'Alpine', country: '🇫🇷', points: 18, wins: 0, podiums: 0 },
  { position: 13, name: 'Yuki Tsunoda', team: 'RB', country: '🇯🇵', points: 15, wins: 0, podiums: 0 },
  { position: 14, name: 'Jack Doohan', team: 'Alpine', country: '🇦🇺', points: 10, wins: 0, podiums: 0 },
  { position: 15, name: 'Alexander Albon', team: 'Williams', country: '🇹🇭', points: 8, wins: 0, podiums: 0 },
  { position: 16, name: 'Nico Hülkenberg', team: 'Kick Sauber', country: '🇩🇪', points: 6, wins: 0, podiums: 0 },
  { position: 17, name: 'Liam Lawson', team: 'RB', country: '🇳🇿', points: 4, wins: 0, podiums: 0 },
  { position: 18, name: 'Carlos Sainz Jr', team: 'Williams', country: '🇪🇸', points: 2, wins: 0, podiums: 0 },
  { position: 19, name: 'Ollie Bearman', team: 'Haas', country: '🇬🇧', points: 1, wins: 0, podiums: 0 },
  { position: 20, name: 'Gabriel Bortoleto', team: 'Kick Sauber', country: '🇧🇷', points: 0, wins: 0, podiums: 0 }
];

// Race calendar data
const races = [
  { round: 1, name: 'Bahrain Grand Prix', circuit: 'Bahrain International Circuit', date: '02 Mar', status: 'completed', winner: 'Verstappen' },
  { round: 2, name: 'Saudi Arabian Grand Prix', circuit: 'Jeddah Corniche Circuit', date: '09 Mar', status: 'completed', winner: 'Verstappen' },
  { round: 3, name: 'Australian Grand Prix', circuit: 'Albert Park Circuit', date: '23 Mar', status: 'completed', winner: 'Verstappen' },
  { round: 4, name: 'Japanese Grand Prix', circuit: 'Suzuka International Racing Course', date: '06 Apr', status: 'completed', winner: 'Leclerc' },
  { round: 5, name: 'Chinese Grand Prix', circuit: 'Shanghai International Circuit', date: '20 Apr', status: 'completed', winner: 'Verstappen' },
  { round: 6, name: 'Miami Grand Prix', circuit: 'Miami International Autodrome', date: '04 Mag', status: 'completed', winner: 'Verstappen' },
  { round: 7, name: 'Emilia Romagna Grand Prix', circuit: 'Autodromo Enzo e Dino Ferrari', date: '18 Mag', status: 'next', winner: null },
  { round: 8, name: 'Monaco Grand Prix', circuit: 'Circuit de Monaco', date: '25 Mag', status: 'upcoming', winner: null },
  { round: 9, name: 'Spanish Grand Prix', circuit: 'Circuit de Barcelona-Catalunya', date: '01 Giu', status: 'upcoming', winner: null },
  { round: 10, name: 'Canadian Grand Prix', circuit: 'Circuit Gilles-Villeneuve', date: '15 Giu', status: 'upcoming', winner: null },
  { round: 11, name: 'Austrian Grand Prix', circuit: 'Red Bull Ring', date: '29 Giu', status: 'upcoming', winner: null },
  { round: 12, name: 'British Grand Prix', circuit: 'Silverstone Circuit', date: '06 Lug', status: 'upcoming', winner: null },
  { round: 13, name: 'Hungarian Grand Prix', circuit: 'Hungaroring', date: '20 Lug', status: 'upcoming', winner: null },
  { round: 14, name: 'Belgian Grand Prix', circuit: 'Circuit de Spa-Francorchamps', date: '27 Lug', status: 'upcoming', winner: null },
  { round: 15, name: 'Dutch Grand Prix', circuit: 'Circuit Zandvoort', date: '31 Ago', status: 'upcoming', winner: null },
  { round: 16, name: 'Italian Grand Prix', circuit: 'Autodromo Nazionale Monza', date: '07 Set', status: 'upcoming', winner: null },
  { round: 17, name: 'Azerbaijan Grand Prix', circuit: 'Baku City Circuit', date: '14 Set', status: 'upcoming', winner: null },
  { round: 18, name: 'Singapore Grand Prix', circuit: 'Marina Bay Street Circuit', date: '21 Set', status: 'upcoming', winner: null },
  { round: 19, name: 'United States Grand Prix', circuit: 'Circuit of the Americas', date: '19 Ott', status: 'upcoming', winner: null },
  { round: 20, name: 'Mexico City Grand Prix', circuit: 'Autódromo Hermanos Rodríguez', date: '26 Ott', status: 'upcoming', winner: null },
  { round: 21, name: 'São Paulo Grand Prix', circuit: 'Autódromo José Carlos Pace', date: '09 Nov', status: 'upcoming', winner: null },
  { round: 22, name: 'Las Vegas Grand Prix', circuit: 'Las Vegas Strip Circuit', date: '22 Nov', status: 'upcoming', winner: null },
  { round: 23, name: 'Qatar Grand Prix', circuit: 'Lusail International Circuit', date: '30 Nov', status: 'upcoming', winner: null },
  { round: 24, name: 'Abu Dhabi Grand Prix', circuit: 'Yas Marina Circuit', date: '07 Dic', status: 'upcoming', winner: null }
];

// Teams data
const teams = [
  { position: 1, name: 'Red Bull Racing', country: 'Austria', drivers: ['Max Verstappen', 'Sergio Pérez'], points: 246 },
  { position: 2, name: 'Ferrari', country: 'Italia', drivers: ['Charles Leclerc', 'Lewis Hamilton'], points: 224 },
  { position: 3, name: 'McLaren', country: 'Regno Unito', drivers: ['Lando Norris', 'Oscar Piastri'], points: 170 },
  { position: 4, name: 'Mercedes', country: 'Germania', drivers: ['George Russell', 'Andrea Kimi Antonelli'], points: 97 },
  { position: 5, name: 'Aston Martin', country: 'Regno Unito', drivers: ['Fernando Alonso', 'Lance Stroll'], points: 65 },
  { position: 6, name: 'Alpine', country: 'Francia', drivers: ['Pierre Gasly', 'Jack Doohan'], points: 28 },
  { position: 7, name: 'RB', country: 'Italia', drivers: ['Yuki Tsunoda', 'Liam Lawson'], points: 19 },
  { position: 8, name: 'Williams', country: 'Regno Unito', drivers: ['Alexander Albon', 'Carlos Sainz Jr'], points: 10 },
  { position: 9, name: 'Kick Sauber', country: 'Svizzera', drivers: ['Nico Hülkenberg', 'Gabriel Bortoleto'], points: 6 },
  { position: 10, name: 'Haas', country: 'Stati Uniti', drivers: ['Ollie Bearman', 'Esteban Ocon'], points: 1 }
];

// DOM Elements
const navTabs = document.querySelectorAll('.nav-tab');
const sections = document.querySelectorAll('.section');
const driversGrid = document.getElementById('drivers-grid');
const calendarList = document.getElementById('calendar-list');
const teamsGrid = document.getElementById('teams-grid');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  renderDrivers();
  renderCalendar();
  renderTeams();
});

// Navigation functionality
function initNavigation() {
  navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      navTabs.forEach(t => t.classList.remove('active'));
      // Add active class to clicked tab
      tab.classList.add('active');
      
      // Hide all sections
      sections.forEach(s => s.classList.remove('active'));
      // Show target section
      const targetSection = document.getElementById(tab.dataset.section);
      if (targetSection) {
        targetSection.classList.add('active');
      }
    });
  });
}

// Render drivers standings
function renderDrivers() {
  driversGrid.innerHTML = drivers.map(driver => {
    const teamColor = teamColors[driver.team] || '#E10600';
    const positionClass = driver.position === 1 ? 'gold' : 
                          driver.position === 2 ? 'silver' : 
                          driver.position === 3 ? 'bronze' : 'default';
    
    return `
      <div class="driver-card" style="--team-color: ${teamColor}">
        <div class="driver-header">
          <div class="driver-position ${positionClass}">${driver.position}</div>
          <div class="driver-points">
            <div class="driver-points-value">${driver.points}</div>
            <div class="driver-points-label">Punti</div>
          </div>
        </div>
        <div class="driver-info">
          <div class="driver-name">${driver.country} ${driver.name}</div>
          <div class="driver-team">
            <span class="team-color-dot" style="background: ${teamColor}"></span>
            ${driver.team}
          </div>
        </div>
        <div class="driver-stats">
          <div class="driver-stat">
            <div class="driver-stat-value">${driver.wins}</div>
            <div class="driver-stat-label">Vittorie</div>
          </div>
          <div class="driver-stat">
            <div class="driver-stat-value">${driver.podiums}</div>
            <div class="driver-stat-label">Podi</div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

// Render race calendar
function renderCalendar() {
  calendarList.innerHTML = races.map(race => {
    const statusClass = race.status;
    const statusText = race.status === 'completed' ? '✓ Completato' :
                       race.status === 'next' ? '🔴 Prossima' : 'In arrivo';
    
    return `
      <div class="race-card ${statusClass}">
        <div class="race-round">
          <span class="race-round-label">Round</span>
          <span class="race-round-number">${race.round}</span>
        </div>
        <div class="race-info">
          <div class="race-name">${race.name}</div>
          <div class="race-circuit">${race.circuit}</div>
          ${race.winner ? `<div class="race-circuit" style="color: #FFD700">🏆 Vincitore: ${race.winner}</div>` : ''}
        </div>
        <div class="race-date">
          <div class="race-day">${race.date.split(' ')[0]}</div>
          <div class="race-month">${race.date.split(' ')[1]} 2026</div>
        </div>
        <span class="race-status ${statusClass}">${statusText}</span>
      </div>
    `;
  }).join('');
}

// Render teams standings
function renderTeams() {
  teamsGrid.innerHTML = teams.map(team => {
    const teamColor = teamColors[team.name] || '#E10600';
    
    return `
      <div class="team-card" style="--team-color: ${teamColor}">
        <div class="team-header">
          <div class="team-logo" style="background: ${teamColor}">${team.name.substring(0, 3).toUpperCase()}</div>
          <div class="team-position">#${team.position}</div>
        </div>
        <div class="team-name">${team.name}</div>
        <div class="team-country">📍 ${team.country}</div>
        <div class="team-drivers">
          ${team.drivers.map(driverName => {
            const driver = drivers.find(d => d.name === driverName);
            const points = driver ? driver.points : 0;
            return `
              <div class="team-driver">
                <span class="team-driver-name">${driverName}</span>
                <span class="team-driver-points">${points} pts</span>
              </div>
            `;
          }).join('')}
        </div>
        <div class="team-points">
          <div class="team-points-value">${team.points}</div>
          <div class="team-points-label">Punti Totali</div>
        </div>
      </div>
    `;
  }).join('');
}
