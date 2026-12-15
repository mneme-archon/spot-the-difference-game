import {createGame} from './game.js';
const params=new URLSearchParams(location.search);
const value=Number(params.get('seed')??7);
createGame(Number.isFinite(value)?value:7,params.get('shot'));
