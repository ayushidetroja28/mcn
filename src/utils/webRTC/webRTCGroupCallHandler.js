import * as wss from '../wssConnection/wssConnection';
import store from '../../store';
import { callStates, clearGroupCallData, setCallState, setGroupCallActive, setGroupCallIncomingStreams } from '../../services/slices/callSlice';

let myPeer;
let myPeerId;
let groupCallRoomId;
let groupCallHost = false;

export const connectWithMyPeer = () => {
  console.log("-----------start to connect");
  myPeer = new window.Peer(undefined, {
    config: {
      'iceServers': [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' },
        { urls: 'stun:stun2.l.google.com:19302' },
        {
          urls: 'turn:13.127.123.238:3478?transport=udp',
          username: 'techknowledge',
          credential: 'Techknowledge12345'
        }
      ]
    }
  }, {
    // path: '/peerjs', // The path to your PeerJS server (if you have one)
    host: `/${process.env.REACT_APP_MEETING_URL}`,
    port: "443",
    secure: true,
  });

  // myPeer = new window.Peer(undefined, {
  //   path: '/peerjs',
  //   host: '/',
  //   port: '5000'
  // });

  console.log("-----myPeer------", myPeer);

  myPeer.on('open', (id) => {
    console.log('succesfully connected with peer server');
    myPeerId = id;
  });

  myPeer.on('call', call => {
    call.answer(store.getState().call.localStream);
    call.on('stream', incomingStream => {
      const streams = store.getState().call.groupCallStreams;
      const stream = streams.find(stream => stream.id === incomingStream.id);

      if (!stream) {
        addVideoStream(incomingStream);
      }
    });
  });
};

export const createNewGroupCall = () => {
  groupCallHost = true;
  wss.registerGroupCall({
    type: "interviewee",
    username: store.getState().dashboard.username,
    peerId: myPeerId
  });

  store.dispatch(setGroupCallActive(true));
  store.dispatch(setCallState(callStates.CALL_IN_PROGRESS));
};

export const joinGroupCall = (hostSocketId, roomId) => {
  const localStream = store.getState().call.localStream;
  groupCallRoomId = roomId;

  wss.userWantsToJoinGroupCall({
    username: store.getState().dashboard.username,
    peerId: myPeerId,
    hostSocketId,
    roomId,
    localStreamId: localStream.id
  });

  store.dispatch(setGroupCallActive(true));
  store.dispatch(setCallState(callStates.CALL_IN_PROGRESS));
};
export const joinGuestGroupCall = (hostSocketId, roomId) => {
  groupCallRoomId = roomId;

  wss.userWantsToJoinGroupCall({
    username: store.getState().dashboard.username,
    peerId: myPeerId,
    hostSocketId,
    roomId,
  });

  store.dispatch(setGroupCallActive(true));
  store.dispatch(setCallState(callStates.CALL_IN_PROGRESS));
};

// Function to handle ICE candidates and send them to the signaling server
const handleICECandidateEvent = (event) => {
  if (event.candidate) {
    wss.sendGroupCallIceCandidate({
      candidate: event.candidate,
      peerId: event.target.peerId
    });
  }
};

export const connectToNewUser = (data) => {
  const localStream = store.getState().call.localStream;
  const call = myPeer.call(data.peerId, localStream);

  call.on('stream', (incomingStream) => {
    const streams = store.getState().call.groupCallStreams;
    const stream = streams.find(stream => stream.id === incomingStream.id);
    if (!stream) {
      addVideoStream(incomingStream);
    }
  });

  // Add event listener for ICE candidates
  call.on('icecandidate', handleICECandidateEvent);

};

export const handleReceivedICECandidate = (data) => {
  const peerConnection = myPeer.connections[data.from];
  if (peerConnection && peerConnection[0]) {
    if (data.candidate) {
      const candidate = new RTCIceCandidate(data.candidate);
      peerConnection[0].addIceCandidate(candidate).then(() => {
        console.log('ICE Candidate successfully added.');
      }).catch(error => {
        console.error('Error adding received ICE candidate:', error);
      });
    } else {
      console.warn('Received null or invalid ICE candidate:', data.candidate);
    }
  } else {
    console.error('No peer connection found for:', data.from);
  }
};

export const leaveGroupCall = (location) => {
  if (groupCallHost) {
    wss.groupCallClosedByHost({
      peerId: myPeerId
    });
  } else {
  }
  wss.userLeftGroupCall({
    streamId: store?.getState()?.call?.localStream?.id,
    roomId: groupCallRoomId
  });
  clearGroupData(location);
};

export const clearGroupData = (location) => {
  // groupCallRoomId = null;
  // groupCallHost = null;
  // store.dispatch(clearGroupCallData());
  // myPeer.destroy();
  // connectWithMyPeer();

  const localStream = store.getState().call.localStream;
  // localStream.getVideoTracks()[0].enabled = true;
  // localStream.getAudioTracks()[0].enabled = true;
  localStream.getTracks().forEach((track) => {
    track.stop();
  });
  // stop only audio
  localStream.getAudioTracks()[0].stop();
  // stop only video
  localStream.getVideoTracks()[0].stop();
  window.location = location;
};

export const removeInactiveStream = (data) => {
  const groupCallStreams = store.getState().call.groupCallStreams.filter(
    stream => stream.id !== data.streamId
  );
  store.dispatch(setGroupCallIncomingStreams(groupCallStreams));
};

const addVideoStream = (incomingStream) => {
  const groupCallStreams = [
    ...store.getState().call.groupCallStreams,
    incomingStream
  ];

  store.dispatch(setGroupCallIncomingStreams(groupCallStreams));
};

// if group call is active return roomId if not return false
export const checkActiveGroupCall = () => {
  if (store.getState().call.groupCallActive) {
    return groupCallRoomId;
  } else {
    return false;
  }
};
