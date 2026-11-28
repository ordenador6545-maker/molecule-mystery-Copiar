'use strict';

const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');
const { SUBSTANCES } = require('./substances');

const PORT = process.env.PORT || 3000;
const ROUND_COUNT = 5;
const POINTS = [100, 80, 60, 40, 20];
const MAX_PLAYERS = 12;
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: process.env.CORS_ORIGIN || '*' } });
const rooms = new Map();

app.use(express.static(path.join(__dirname, 'public')));
app.get('/health', (_req, res) => res.json({ ok: true, service: 'molecule-mystery-multiplayer' }));

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function normalize(value) {
  return String(value || '').toLocaleLowerCase('es')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}
function makeCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code;
  do {
    code = Array.from({ length: 6 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('');
  } while (rooms.has(code));
  return code;
}
function cleanName(value) {
  return String(value || '').replace(/[<>]/g, '').trim().slice(0, 18);
}
function getPlayer(room, socketId) {
  return room.players.find(player => player.id === socketId);
}
function currentSubstance(room) {
  return room.deck[room.roundIndex];
}
function createOptions(room) {
  if (room.options.length) return;
  const current = currentSubstance(room);
  const distractors = shuffle(SUBSTANCES.filter(item => item.id !== current.id)).slice(0, 3).map(item => item.name);
  room.options = shuffle([current.name, ...distractors]);
}
function startNextRound(room) {
  room.status = 'playing';
  room.clueIndex = 0;
  room.options = [];
  room.players.forEach(player => {
    player.solved = false;
    player.roundPoints = 0;
    player.wrongOptions = [];
    player.feedback = '';
    player.lastAnswer = '';
  });
}
function revealRound(room) {
  if (room.status !== 'playing') return;
  room.status = 'reveal';
  const substance = currentSubstance(room);
  room.roundResults.push({
    round: room.roundIndex + 1,
    substance: substance.name,
    formula: substance.formula,
    scores: room.players.map(player => ({ id: player.id, name: player.name, points: player.roundPoints }))
  });
}
function publicState(room, viewerId) {
  const me = getPlayer(room, viewerId);
  const substance = room.status === 'reveal' || room.status === 'finished' ? currentSubstance(room) : null;
  const leaderboard = [...room.players]
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'es'))
    .map(player => ({ id: player.id, name: player.name, score: player.score, roundPoints: player.roundPoints, solved: player.solved, isHost: player.id === room.hostId }));
  return {
    code: room.code,
    status: room.status,
    hostId: room.hostId,
    roundNumber: Math.min(room.roundIndex + 1, ROUND_COUNT),
    roundCount: ROUND_COUNT,
    clueIndex: room.clueIndex,
    clueCount: 5,
    clue: room.status === 'playing' ? currentSubstance(room).clues[room.clueIndex] : null,
    pointsForCorrect: room.status === 'playing' ? POINTS[room.clueIndex] : 0,
    options: room.status === 'playing' && room.clueIndex === 4 ? room.options : [],
    players: leaderboard,
    me: me ? {
      id: me.id,
      name: me.name,
      score: me.score,
      roundPoints: me.roundPoints,
      solved: me.solved,
      wrongOptions: me.wrongOptions,
      feedback: me.feedback,
      lastAnswer: me.lastAnswer
    } : null,
    reveal: substance ? {
      name: substance.name,
      formula: substance.formula,
      cid: substance.cid,
      family: substance.family,
      mechanism: substance.mechanism,
      explain: substance.explain,
      effect: substance.effect
    } : null,
    finalRanking: room.status === 'finished' ? [...room.players]
      .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, 'es'))
      .map((player, index) => ({ position: index + 1, name: player.name, score: player.score, id: player.id })) : null,
    rounds: room.status === 'finished' ? room.roundResults : null
  };
}
function broadcast(room) {
  room.players.forEach(player => {
    io.to(player.id).emit('room_state', publicState(room, player.id));
  });
}
function isHost(socket, room) {
  return room.hostId === socket.id;
}
function getRoomFor(socket) {
  const code = socket.data.roomCode;
  return code ? rooms.get(code) : null;
}
function fail(socket, message) {
  socket.emit('action_error', message);
}

io.on('connection', socket => {
  socket.on('create_room', payload => {
    const name = cleanName(payload && payload.name);
    if (!name) return fail(socket, 'Escribe un apodo para crear la sala.');
    const code = makeCode();
    const room = {
      code, hostId: socket.id, status: 'waiting', roundIndex: 0, clueIndex: 0,
      deck: shuffle(SUBSTANCES).slice(0, ROUND_COUNT), options: [], players: [], roundResults: []
    };
    room.players.push({ id: socket.id, name, score: 0, roundPoints: 0, solved: false, wrongOptions: [], feedback: '', lastAnswer: '' });
    rooms.set(code, room);
    socket.data.roomCode = code;
    socket.join(code);
    broadcast(room);
  });

  socket.on('join_room', payload => {
    const code = String(payload && payload.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    const name = cleanName(payload && payload.name);
    const room = rooms.get(code);
    if (!name) return fail(socket, 'Escribe un apodo para entrar.');
    if (!room) return fail(socket, 'No encontramos esa sala. Comprueba el código.');
    if (room.status !== 'waiting') return fail(socket, 'La partida ya ha comenzado. Pide que creen una nueva sala.');
    if (room.players.length >= MAX_PLAYERS) return fail(socket, `La sala ha llegado al límite de ${MAX_PLAYERS} jugadores.`);
    if (room.players.some(player => normalize(player.name) === normalize(name))) return fail(socket, 'Ese apodo ya está ocupado en esta sala.');
    room.players.push({ id: socket.id, name, score: 0, roundPoints: 0, solved: false, wrongOptions: [], feedback: '', lastAnswer: '' });
    socket.data.roomCode = code;
    socket.join(code);
    broadcast(room);
  });

  socket.on('start_game', () => {
    const room = getRoomFor(socket);
    if (!room) return fail(socket, 'No estás dentro de una sala.');
    if (!isHost(socket, room)) return fail(socket, 'Solo quien creó la sala puede iniciar la partida.');
    if (room.status !== 'waiting') return;
    if (room.players.length < 2) return fail(socket, 'Necesitáis al menos 2 jugadores para empezar.');
    room.roundIndex = 0;
    room.roundResults = [];
    room.players.forEach(player => { player.score = 0; });
    startNextRound(room);
    broadcast(room);
  });

  socket.on('next_clue', () => {
    const room = getRoomFor(socket);
    if (!room || room.status !== 'playing') return;
    if (!isHost(socket, room)) return fail(socket, 'Solo quien creó la sala puede avanzar las pistas.');
    if (room.clueIndex < 4) room.clueIndex += 1;
    if (room.clueIndex === 4) createOptions(room);
    room.players.forEach(player => { player.feedback = ''; });
    broadcast(room);
  });

  socket.on('submit_guess', payload => {
    const room = getRoomFor(socket);
    const player = room && getPlayer(room, socket.id);
    if (!room || room.status !== 'playing' || !player || player.solved) return;
    const guess = String(payload && payload.guess || '').trim().slice(0, 80);
    if (!guess) return fail(socket, 'Escribe una respuesta.');
    player.lastAnswer = guess;
    const substance = currentSubstance(room);
    const accepted = [substance.name, ...(substance.aliases || [])].map(normalize);
    if (accepted.includes(normalize(guess))) {
      player.solved = true;
      player.roundPoints = POINTS[room.clueIndex];
      player.score += player.roundPoints;
      player.feedback = `¡Correcto! Has conseguido ${player.roundPoints} puntos.`;
      if (room.players.length && room.players.every(item => item.solved)) revealRound(room);
    } else {
      player.feedback = 'No es esa molécula. No pierdes puntos: puedes volver a intentarlo o esperar a la siguiente pista.';
    }
    broadcast(room);
  });

  socket.on('choose_option', payload => {
    const room = getRoomFor(socket);
    const player = room && getPlayer(room, socket.id);
    if (!room || room.status !== 'playing' || room.clueIndex !== 4 || !player || player.solved) return;
    const choice = String(payload && payload.choice || '').trim().slice(0, 80);
    if (!room.options.includes(choice)) return fail(socket, 'Esa opción no está disponible.');
    if (normalize(choice) === normalize(currentSubstance(room).name) || (currentSubstance(room).aliases || []).map(normalize).includes(normalize(choice))) {
      player.solved = true;
      player.roundPoints = POINTS[room.clueIndex];
      player.score += player.roundPoints;
      player.feedback = `¡Correcto! Has conseguido ${player.roundPoints} puntos.`;
      if (room.players.length && room.players.every(item => item.solved)) revealRound(room);
    } else if (!player.wrongOptions.some(item => normalize(item) === normalize(choice))) {
      player.wrongOptions.push(choice);
      player.score = Math.max(0, player.score - 10);
      player.feedback = `Esa no es. −10 puntos. Te quedan ${Math.max(0, room.options.length - 1 - player.wrongOptions.length)} opciones sin probar.`;
    }
    broadcast(room);
  });

  socket.on('reveal_round', () => {
    const room = getRoomFor(socket);
    if (!room || room.status !== 'playing' || !isHost(socket, room)) return;
    revealRound(room);
    broadcast(room);
  });

  socket.on('next_round', () => {
    const room = getRoomFor(socket);
    if (!room || room.status !== 'reveal' || !isHost(socket, room)) return;
    if (room.roundIndex + 1 >= ROUND_COUNT) {
      room.status = 'finished';
    } else {
      room.roundIndex += 1;
      startNextRound(room);
    }
    broadcast(room);
  });

  socket.on('leave_room', () => leaveRoom(socket));
  socket.on('disconnect', () => leaveRoom(socket));
});

function leaveRoom(socket) {
  const code = socket.data.roomCode;
  if (!code) return;
  const room = rooms.get(code);
  socket.data.roomCode = null;
  if (!room) return;
  room.players = room.players.filter(player => player.id !== socket.id);
  if (!room.players.length) {
    rooms.delete(code);
    return;
  }
  if (room.hostId === socket.id) room.hostId = room.players[0].id;
  if (room.status === 'playing' && room.players.every(player => player.solved)) revealRound(room);
  broadcast(room);
}

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Molecule Mystery multijugador escuchando en http://localhost:${PORT}`);
});
