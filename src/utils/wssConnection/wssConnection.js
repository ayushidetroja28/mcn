import socketClient from 'socket.io-client';
import { setActiveUsers, setGroupCalls, setGroupCallsOWN } from '../../services/slices/dashboardSlice';
import store from '../../store';
import * as webRTCGroupCallHandler from '../webRTC/webRTCGroupCallHandler';
import * as webRTCGroupHandler from '../webRTC/webRTCGroupCallHandler';
import * as webRTCHandler from '../webRTC/webRTCHandler';

const SERVER = `https://${process.env.REACT_APP_MEETING_URL}/`;
// const SERVER = 'https://webrtc.mycareernext.com';
// const SERVER = 'http://localhost:5000';

const broadcastEventTypes = {
  ACTIVE_USERS: 'ACTIVE_USERS',
  GROUP_CALL_ROOMS: 'GROUP_CALL_ROOMS'
};

let socket;

export const connectWithWebSocket = () => {
  socket = socketClient(SERVER);

  socket.on('connection', () => {
    console.log('succesfully connected with wss server');
    console.log(socket.id);
    webRTCHandler.getLocalStream();
    webRTCGroupHandler.connectWithMyPeer();
  });

  socket.on('broadcast', (data) => {
    handleBroadcastEvents(data);
  });

  // listeners related with group calls

  socket.on('group-call-join-request', (data) => {
    webRTCGroupCallHandler.connectToNewUser(data);
  });

  socket.on('group-call-user-left', (data) => {
    webRTCGroupCallHandler.removeInactiveStream(data);
  });

  // Handle the incoming ICE candidate in `connectWithWebSocket`
  socket.on('group-call-ice-candidate', (data) => {
    webRTCGroupCallHandler.handleReceivedICECandidate(data);
  });
};

export const registerNewUser = (username) => {
  socket.emit('register-new-user', {
    username: username,
    socketId: socket.id
  });
};

// emitting events related with group calls

export const registerGroupCall = (data) => {
  socket.emit('group-call-register', data);
};

export const userWantsToJoinGroupCall = (data) => {
  socket.emit('group-call-join-request', data);
};

export const userLeftGroupCall = (data) => {
  socket.emit('group-call-user-left', data);
};

export const groupCallClosedByHost = (data) => {
  socket.emit('group-call-closed-by-host', data);
};

// Function to send ICE candidates to the server
export const sendGroupCallIceCandidate = (data) => {
  socket.emit('group-call-ice-candidate', data);
};

const handleBroadcastEvents = (data) => {
  switch (data.event) {
    case broadcastEventTypes.ACTIVE_USERS:
      const activeUsers = data.activeUsers.filter(activeUser => activeUser.socketId !== socket.id);
      store.dispatch(setActiveUsers(activeUsers));
      break;
    case broadcastEventTypes.GROUP_CALL_ROOMS:
      const groupCallRooms = data.groupCallRooms.filter(room => room.socketId !== socket.id);
      const groupCallRoomsOWN = data.groupCallRooms.filter(room => room.socketId === socket.id);
      const activeGroupCallRoomId = webRTCGroupCallHandler.checkActiveGroupCall();

      // if (activeGroupCallRoomId) {
      //   const room = groupCallRooms.find(room => room.roomId === activeGroupCallRoomId);
      //   if (!room) {
      //     webRTCGroupCallHandler.clearGroupData();
      //   }
      // }
      store.dispatch(setGroupCalls(groupCallRooms));
      store.dispatch(setGroupCallsOWN(groupCallRoomsOWN));
      break;
    default:
      break;
  }
};
